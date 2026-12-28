/* web.c - what mini-smalltalk's virtual machine needs to live in a browser, in place of its tui.c, widgets.c, tools.c and main.c.

   The machine itself (object.c, interp.c, prims.c and so on) is compiled as it stands in the mini-smalltalk repository; two
   of its files are included here rather than compiled apart, so that their static functions can be reached.

   What is evaluated runs as a Smalltalk process, a slice at a time (web_run), so that it can be stopped, and can wait for an
   answer from the person.  worker.js calls all of this. */
#include <emscripten.h>
#include "prims.c"
static oop web_primitive(int n, oop *args, int nargs, bool *ok);
#define call_primitive web_primitive
#include "interp.c"
#undef call_primitive

#define WEB EMSCRIPTEN_KEEPALIVE

/* something for the page to do or show; b is text, and c a number */
EM_JS(void, web_event, (const char *kind, const char *a, const char *b, const char *d, int c), {
    const s = (p) => (Number(p) ? UTF8ToString(Number(p)) : null);
    Module.event(s(kind), s(a), s(b), s(d), c);
});
/* fetches url; the answer's size, or -1 when it failed.  The bytes, or the message, wait in Module.fetched */
EM_JS(int, web_fetch, (const char *url), {
    try {
        const x = new XMLHttpRequest();
        x.open("GET", UTF8ToString(Number(url)), false);
        x.responseType = "arraybuffer";
        x.send();
        if (x.status >= 200 && x.status < 300) {
            Module.fetched = new Uint8Array(x.response);
            return Module.fetched.length;
        }
        Module.fetched = new TextEncoder().encode("the server answered " + x.status);
    } catch (e) {
        Module.fetched = new TextEncoder().encode("could not fetch it: no network, or that server does not let web pages read from it");
    }
    return -1;
});
EM_JS(int, web_fetched_size, (void), { return Module.fetched.length; });
EM_JS(void, web_fetched, (void *to), { HEAPU8.set(Module.fetched, Number(to)); Module.fetched = null; });

/* ---------- objects the page holds on to, by number ---------- */
static oop held = NULL;
static int hold(oop o) {
    if (!held) { held = new_array(64); gc_add_root(&held); }
    for (uint32_t i = 1; i < held->size; i++) if (SLOT(held, i) == nilobj) { SLOT(held, i) = new_assoc(nilobj, o); return (int)i; }
    oop big = new_array((int)held->size * 2); for (uint32_t i = 0; i < held->size; i++) SLOT(big, i) = SLOT(held, i);
    int n = (int)held->size; held = big; SLOT(held, n) = new_assoc(nilobj, o); return n;
}
static oop object(int h) { return h > 0 && held && h < (int)held->size && SLOT(held, h) != nilobj ? SLOT(SLOT(held, h), A_VALUE) : nilobj; }
WEB void web_release(int h) { if (h > 0 && held && h < (int)held->size) SLOT(held, h) = nilobj; }

/* ---------- text for the page: a buffer that lasts until the next call.  Lists are separated by \x1e ---------- */
static char *out = NULL; static size_t out_len = 0, out_cap = 0;
static void out_clear(void) { out_len = 0; }
static void out_add(const char *s, size_t n) {
    if (out_len + n + 1 > out_cap) { out_cap = (out_len + n + 1) * 2 + 1024; out = realloc(out, out_cap); }
    memcpy(out + out_len, s, n); out_len += n; out[out_len] = 0;
}
static void out_str(const char *s) { out_add(s, strlen(s)); }
static void out_item(const char *s, size_t n) { out_add(s, n); out_add("\x1e", 1); }
static bool bytes_oop(oop o) { return !IS_INT(o) && o != nilobj && o->kind == KIND_BYTES; }
static void out_oop(oop o) { if (bytes_oop(o)) out_add((char *)BYTES(o), o->size); }
static char *out_done(void) { if (!out) out_add("", 0); out[out_len] = 0; return out; }
WEB int web_length(void) { return (int)out_len; }

typedef struct { char **v; int n, cap; } Names;
static int by_name(const void *a, const void *b) { return strcmp(*(char **)a, *(char **)b); }
static void add_name(Names *l, oop s, const char *otherwise) {
    char *c = bytes_oop(s) ? str_cstr(s) : strdup("");
    if (!c[0]) { free(c); c = strdup(otherwise); }
    if (l->n == l->cap) l->v = realloc(l->v, (l->cap = l->cap * 2 + 64) * sizeof(char *));
    l->v[l->n++] = c;
}
static char *out_names(Names *l) {   /* sorted, and each once */
    out_clear(); qsort(l->v, l->n, sizeof(char *), by_name);
    for (int i = 0; i < l->n; i++) if (!i || strcmp(l->v[i], l->v[i - 1])) out_item(l->v[i], strlen(l->v[i]));
    for (int i = 0; i < l->n; i++) free(l->v[i]);
    free(l->v); return out_done();
}

/* ---------- starting ---------- */
/* image: the file to start from, or "" for the kernel's sources in dir.  Answers "" or what went wrong. */
WEB char *web_start(const char *dir, const char *image, const char *extra) {
    static char err[1024]; err[0] = 0;
    kernel_dir = strdup(dir);
    if (image[0]) { if (!image_load(image, err, sizeof err)) return err; }
    else { st_init(); if (!load_kernel(dir, err, sizeof err)) return err; }
    char e[512]; if (!file_in(extra, e, sizeof e)) snprintf(err, sizeof err, "%s", e);
    return err;
}
/* the changes made before; after this every change is written to the file */
WEB char *web_changes(void) {
    static char err[1024]; err[0] = 0;
    if (access(changes_path, R_OK) == 0) file_in(changes_path, err, sizeof err);
    changes_logging = true; return err;
}
WEB char *web_changes_path(void) { return (char *)changes_abs_path(); }
WEB int web_changes_count(void) { return changes_count; }
WEB int web_changes_failures(void) { return changes_failures; }

/* ---------- running: one job at a time, as a process of its own, with whatever was forked beside it ---------- */
enum { J_METHOD = 0, J_RECEIVER, J_ARGS, J_RESULT, J_DONE };
enum { MORE = 1, WAITING = 2, DONE = 4, FAILED = 8, OTHER_FAILED = 16 };
static oop job = NULL, job_proc = NULL, job_ctx = NULL, args_list = NULL; static int asking = 0;
static void init_job(void) {
    if (args_list) return;
    job = job_proc = job_ctx = nilobj; args_list = new_array(8);
    gc_add_root(&job); gc_add_root(&job_proc); gc_add_root(&job_ctx); gc_add_root(&args_list);
}
static bool start_job(oop method, oop receiver, oop args) {
    init_job();
    oop cls = global_lookup("BrowserJob"); if (cls == nilobj) return false;
    job = new_object(cls, 0); SLOT(job, J_METHOD) = method; SLOT(job, J_RECEIVER) = receiver; SLOT(job, J_ARGS) = args; SLOT(job, J_DONE) = falseobj;
    job_ctx = new_context(lookup_method(cls, new_symbol("run")), job, nilobj, nilobj, nilobj); ctx_capture(job_ctx);
    job_proc = new_object(classProcess, 0); SLOT(job_proc, PR_CONTEXT) = job_ctx; SLOT(job_proc, PR_PRIORITY) = SLOT(main_process, PR_PRIORITY);
    ll_add_first(run_queue(proc_prio(job_proc)), job_proc);
    interp.failed = false; interp.errorContext = NULL; return true;
}
WEB int web_eval(int receiver, const char *src) {
    char err[512]; oop r = object(receiver);
    oop m = compile_doit(CLASS_OF(r), src, err, sizeof err);
    if (!m) { snprintf(interp.error, sizeof interp.error, "%s", err); interp.walkback[0] = 0; return 0; }
    return start_job(m, r, new_array(0));
}
static int nargs_given = 0;
WEB void web_arg_text(const char *s) { init_job(); SLOT(args_list, nargs_given++) = new_string(s); }
WEB void web_arg_int(int i) { init_job(); SLOT(args_list, nargs_given++) = MK_INT(i); }
static oop class_called(const char *name) { oop c = global_lookup(name); return !IS_INT(c) && c != nilobj && c->cls && !IS_INT(c->cls) && c->cls->cls == classMetaclass ? c : NULL; }
/* send a message, with the arguments given beforehand, to an object that is held, or to the class or global called name */
WEB int web_send(int receiver, const char *name, const char *selector) {
    init_job(); int n = nargs_given; nargs_given = 0;
    oop args = new_array(n); for (int i = 0; i < n; i++) SLOT(args, i) = SLOT(args_list, i);
    oop r = receiver ? object(receiver) : !strcmp(name, "Smalltalk") ? smalltalk : class_called(name);
    if (!r) { snprintf(interp.error, sizeof interp.error, "no class named %s", name); interp.walkback[0] = 0; return 0; }
    oop m = new_object(classCompiledMethod, 0), lits = new_array(1); SLOT(lits, 0) = new_symbol(selector);
    unsigned char code[64]; int k = 0; code[k++] = OP_PUSH_SELF;
    for (int i = 0; i < n; i++) { code[k++] = OP_PUSH_TEMP; code[k++] = i; }
    code[k++] = OP_SEND; code[k++] = 0; code[k++] = n; code[k++] = OP_RETURN;
    oop bc = new_bytes(classByteArray, k); memcpy(BYTES(bc), code, k);
    SLOT(m, M_HEADER) = MK_HDR(n, n, n + 4); SLOT(m, M_LITERALS) = lits; SLOT(m, M_BYTECODES) = bc; SLOT(m, M_SELECTOR) = symDoIt;
    SLOT(m, M_CLASS) = CLASS_OF(r); SLOT(m, M_PRIM) = MK_INT(0);
    return start_job(m, r, args);
}
/* the job's own frame is no part of what went wrong */
static void tidy_error(void) {
    char *w = strstr(interp.walkback, "BrowserJob>>run\n"); if (w) *w = 0;
    for (oop c = interp.errorContext; c && c != nilobj; c = SLOT(c, CTX_SENDER)) if (SLOT(c, CTX_SENDER) == job_ctx) { SLOT(c, CTX_SENDER) = nilobj; break; }
}
/* stop a process where it is, as an error would */
static void break_process(oop p, const char *why) {
    if (SLOT(p, PR_LIST) != nilobj) ll_remove(SLOT(p, PR_LIST), p);
    remove_delay(p);
    oop c = SLOT(p, PR_CONTEXT); if (c == nilobj) return;
    oop was = interp.active; interp.active = c; interp.failed = false;
    interp_signal_error(why); unwind_after_abort();
    interp.active = was; SLOT(p, PR_CONTEXT) = nilobj;
}
static bool job_going(void) { return job && job != nilobj; }
static int job_failed(void) { tidy_error(); job = job_proc = job_ctx = nilobj; return FAILED; }
/* run for a while.  MORE: call again at once; WAITING: something is asleep, call again soon; DONE, FAILED: the job is over */
WEB int web_run(int ms) {
    init_job(); int r = 0;
    interp.failed = false; interp_run_background(ms);
    if (job_going()) {
        bool dead = SLOT(job_proc, PR_CONTEXT) == nilobj;
        if (SLOT(job, J_DONE) == trueobj) r |= DONE;
        else if (dead && interp.failed) r |= job_failed();
        else if (dead) { SLOT(job, J_RESULT) = nilobj; r |= DONE; }   /* it ended itself */
        else if (interp.failed) r |= OTHER_FAILED;
        else if (!interp_has_background() && !asking) { break_process(job_proc, "deadlock: every process is waiting"); r |= job_failed(); }
    } else if (interp.failed) r |= OTHER_FAILED;
    interp.failed = false;
    for (int p = 1; p <= NUM_PRIORITIES; p++) if (SLOT(run_queue(p), LL_FIRST) != nilobj) r |= MORE;
    if (delay_procs) for (int i = 0; i < MAX_DELAYS; i++) if (SLOT(delay_procs, i) != nilobj) r |= WAITING;
    return r;
}
/* stop the job, if there is one, and otherwise everything that runs by itself.  How many processes that was. */
WEB int web_stop(void) {
    init_job();
    if (job_going()) { break_process(job_proc, "Interrupted"); job_failed(); interp.failed = false; asking = 0; return 1; }
    int n = 0;
    for (int p = 1; p <= NUM_PRIORITIES; p++) for (oop q; (q = ll_remove_first(run_queue(p))) != nilobj; n++) SLOT(q, PR_CONTEXT) = nilobj;
    if (delay_procs) for (int i = 0; i < MAX_DELAYS; i++) { oop q = SLOT(delay_procs, i); if (q != nilobj) { SLOT(q, PR_CONTEXT) = nilobj; SLOT(delay_procs, i) = nilobj; n++; } }
    return n;
}
WEB int web_result(void) { oop r = job_going() ? SLOT(job, J_RESULT) : nilobj; job = job_proc = job_ctx = nilobj; return hold(r); }
WEB char *web_error(void) { return interp.error; }
WEB char *web_walkback(void) { return interp.walkback; }
/* the Debugger package, when it is there, shows errors.  1 if it did */
WEB int web_debug(void) {
    oop dbg = class_called("Debugger");
    if (!dbg || !interp.errorContext || interp.errorContext == nilobj) return 0;
    oop args[2] = { interp.errorContext, new_string(interp.error) };
    char err[sizeof interp.error], wb[sizeof interp.walkback]; strcpy(err, interp.error); strcpy(wb, interp.walkback);
    interp.failed = false; interp_send(dbg, new_symbol("openOn:message:"), args, 2);
    bool ok = !interp.failed; interp.failed = false; interp.errorContext = NULL;
    strcpy(interp.error, err); strcpy(interp.walkback, wb); return ok;
}

/* ---------- primitives that are different here ---------- */
#define PRIM_ASK 1000
static bool strings(oop *args, int from, int to) { for (int i = from; i <= to; i++) if (!bytes_oop(args[i])) return false; return true; }
static oop web_primitive(int n, oop *args, int nargs, bool *ok) {
    char *a = NULL, *b = NULL, *c = NULL; oop self = args[0]; *ok = true;
#define ARG(i) (str_cstr(args[i]))
    switch (n) {
    case 110: if (!strings(args, 1, 1)) break; a = ARG(1); web_event("transcript", a, NULL, NULL, 0); free(a); return self;
    case 111: web_event("transcript", "\n", NULL, NULL, 0); return self;
    case 112: web_event("quit", NULL, NULL, NULL, 0); return self;
    case 119: web_event("inspect", NULL, NULL, NULL, hold(self)); return self;
    case 180: if (!strings(args, 1, 2)) break; a = ARG(1); b = ARG(2); web_event("lesson", a, b, NULL, 0); free(a); free(b); return self;
    case 191: return new_string("Browser");
    case 193: return new_string("browser");
    case 200: web_event("menu", NULL, NULL, NULL, 0); return self;
    case 201: if (!strings(args, 1, 3)) break; a = ARG(1); b = ARG(2); c = ARG(3); web_event("tool", a, b, c, 0); free(a); free(b); free(c); return self;
    case 203: if (!strings(args, 1, 2)) break; a = ARG(1); b = ARG(2); web_event("listtool", a, b, NULL, 0); free(a); free(b); return self;
    case 205: if (!strings(args, 1, 1)) break; a = ARG(1); web_event("notebook", a, NULL, NULL, 0); free(a); return trueobj;
    case PRIM_ASK:   /* ask: title default: text for: box -- the answer goes into the box, and its semaphore is signalled */
        if (!strings(args, 1, 2) || !job_going() || SLOT(processor, PS_ACTIVE) != job_proc) break;
        a = ARG(1); b = ARG(2); asking = hold(args[3]); web_event("ask", a, b, NULL, asking); free(a); free(b); return trueobj;
    case 206: {
        if (!strings(args, 1, 1)) break;
        a = ARG(1); if (strncmp(a, "https://", 8) && strncmp(a, "http://", 7)) { free(a); return call_primitive(n, args, nargs, ok); }   /* (it says why not) */
        int size = web_fetch(a); free(a);
        oop res = new_array(2), s = new_bytes(classString, web_fetched_size()); web_fetched(BYTES(s));
        SLOT(res, 0) = size >= 0 ? trueobj : falseobj; SLOT(res, 1) = s; return res; }
    default: return call_primitive(n, args, nargs, ok);
    }
    *ok = false; return nilobj;
}
/* the answer to an "ask"; given is 0 when they cancelled */
WEB void web_answer(int h, const char *text, int given) {
    if (h != asking) return;
    oop box = object(h); asking = 0; web_release(h); if (box == nilobj) return;
    SLOT(box, 0) = given ? new_string(text) : nilobj;
    oop sem = SLOT(box, 1);
    if (SLOT(sem, LL_FIRST) == nilobj) SLOT(sem, SEM_EXCESS) = MK_INT(INT_VAL(SLOT(sem, SEM_EXCESS)) + 1);
    else make_runnable(ll_remove_first(sem));
}

/* ---------- looking at an object that is held ---------- */
WEB int web_is_nil(int h) { return object(h) == nilobj; }
WEB char *web_text(int h) { out_clear(); out_oop(object(h)); return out_done(); }
WEB int web_is_text(int h) { return bytes_oop(object(h)); }
WEB char *web_strings(int h) {
    out_clear(); oop a = object(h);
    if (!IS_INT(a) && a->cls == classArray) for (uint32_t i = 0; i < a->size; i++) { out_oop(SLOT(a, i)); out_add("\x1e", 1); }
    return out_done();
}
WEB char *web_class_name(int h) { out_clear(); out_oop(class_name_of(CLASS_OF(object(h)))); return out_done(); }
static int fixed_size(oop o) { return o->kind == KIND_BYTES ? 0 : (int)FMT_SIZE(SLOT(o->cls, C_FORMAT)); }
WEB char *web_fields(int h) {
    oop o = object(h); out_clear(); out_item("self", 4);
    if (!IS_INT(o)) {
        if (o->kind != KIND_BYTES) { oop names = class_ivar_names(o->cls); for (uint32_t i = 0; i < names->size; i++) { out_oop(SLOT(names, i)); out_add("\x1e", 1); } }
        int n = (int)o->size - fixed_size(o); if (n > 1000) n = 1000;
        for (int i = 1; i <= n; i++) { char b[16]; snprintf(b, sizeof b, "%d", i); out_item(b, strlen(b)); }
    }
    return out_done();
}
WEB int web_field(int h, int i) {   /* the value of the field at that place in web_fields' list, held */
    oop o = object(h); if (i <= 0) return hold(o); if (IS_INT(o)) return hold(nilobj);
    int fixed = fixed_size(o), k = i - fixed - 1;
    if (i <= fixed) return hold(i <= (int)o->size ? SLOT(o, i - 1) : nilobj);
    if (o->kind == KIND_BYTES) return hold(k < (int)o->size ? (o->cls == classString || o->cls == classSymbol ? charTable[BYTES(o)[k]] : MK_INT(BYTES(o)[k])) : nilobj);
    return hold(i <= (int)o->size ? SLOT(o, i - 1) : nilobj);
}

/* ---------- the classes, for the System Browser ---------- */
#define NO_CATEGORY "Unclassified"
#define NO_PROTOCOL "as yet unclassified"
static oop side(const char *name, int meta) { oop c = class_called(name); return !c ? NULL : meta ? c->cls : c; }
static bool same(oop s, const char *text, const char *otherwise) { return bytes_oop(s) && s->size ? str_eq_c(s, text) : !strcmp(text, otherwise); }
#define EACH_CLASS(c) oop keys_ = dict_keys(smalltalk); for (uint32_t i_ = 0; i_ < keys_->size; i_++) { oop c = dict_at(smalltalk, SLOT(keys_, i_)); \
    if (IS_INT(c) || c == nilobj || !c->cls || IS_INT(c->cls) || c->cls->cls != classMetaclass) continue;
WEB char *web_categories(void) { Names l = { 0 }; EACH_CLASS(c) add_name(&l, SLOT(c, C_CATEGORY), NO_CATEGORY); } return out_names(&l); }
WEB char *web_classes(const char *cat) { Names l = { 0 }; EACH_CLASS(c) if (!cat[0] || same(SLOT(c, C_CATEGORY), cat, NO_CATEGORY)) add_name(&l, SLOT(c, C_NAME), "?"); } return out_names(&l); }
WEB char *web_category_of(const char *cls) { oop c = class_called(cls); out_clear(); if (c) { out_oop(SLOT(c, C_CATEGORY)); if (!out_len) out_str(NO_CATEGORY); } return out_done(); }
WEB char *web_protocols(const char *cls, int meta) {
    Names l = { 0 }; oop c = side(cls, meta);
    if (c) { oop sels = dict_keys(SLOT(c, C_METHODS)); for (uint32_t i = 0; i < sels->size; i++) add_name(&l, SLOT(dict_at(SLOT(c, C_METHODS), SLOT(sels, i)), M_CATEGORY), NO_PROTOCOL); }
    return out_names(&l);
}
WEB char *web_selectors(const char *cls, int meta, const char *proto) {   /* proto "" for all */
    Names l = { 0 }; oop c = side(cls, meta);
    if (c) { oop sels = dict_keys(SLOT(c, C_METHODS)); for (uint32_t i = 0; i < sels->size; i++)
        if (!proto[0] || same(SLOT(dict_at(SLOT(c, C_METHODS), SLOT(sels, i)), M_CATEGORY), proto, NO_PROTOCOL)) add_name(&l, SLOT(sels, i), "?"); }
    return out_names(&l);
}
static oop method_at(const char *cls, int meta, const char *sel) { oop c = side(cls, meta); return c ? dict_at(SLOT(c, C_METHODS), new_symbol(sel)) : NULL; }
WEB char *web_source(const char *cls, int meta, const char *sel) { oop m = method_at(cls, meta, sel); out_clear(); if (m) out_oop(SLOT(m, M_SOURCE)); return out_done(); }
WEB char *web_protocol_of(const char *cls, int meta, const char *sel) { oop m = method_at(cls, meta, sel); out_clear(); if (m) { out_oop(SLOT(m, M_CATEGORY)); if (!out_len) out_str(NO_PROTOCOL); } return out_done(); }
WEB char *web_comment(const char *cls) { oop c = class_called(cls); out_clear(); if (c) out_oop(SLOT(c, C_COMMENT)); return out_done(); }
WEB char *web_definition(const char *cls) {
    oop c = class_called(cls); out_clear(); if (!c) return out_done();
    oop r = interp_send(c, new_symbol("definition"), NULL, 0); if (!interp.failed) out_oop(r); interp.failed = false; return out_done();
}
/* "=" and the selector, or "!" and what is wrong */
WEB char *web_accept(const char *cls, int meta, const char *proto, const char *src) {
    oop c = side(cls, meta); char err[512]; out_clear();
    if (!c) { out_str("!There is no such class any more."); return out_done(); }
    oop m = compile_method(c, src, proto[0] ? proto : NO_PROTOCOL, err, sizeof err);
    if (!m) { out_str("!"); out_str(err); return out_done(); }
    dict_at_put(SLOT(c, C_METHODS), SLOT(m, M_SELECTOR), m); interp_flush_cache();
    changes_log_method(c, proto[0] ? proto : NO_PROTOCOL, src);
    out_str("="); out_oop(SLOT(m, M_SELECTOR)); return out_done();
}
WEB void web_accept_comment(const char *cls, const char *text) { oop c = class_called(cls); if (c) { SLOT(c, C_COMMENT) = new_string(text); changes_log_comment(c, text); } }
WEB void web_remove_method(const char *cls, int meta, const char *sel) {
    oop c = side(cls, meta); if (!c) return;
    oop s = new_symbol(sel); if (dict_remove(SLOT(c, C_METHODS), s)) { interp_flush_cache(); changes_log_remove_method(c, s); }
}
WEB void web_remove_class(const char *cls) {
    if (!class_called(cls)) return;
    dict_remove(smalltalk, new_symbol(cls)); char buf[300]; snprintf(buf, sizeof buf, "Smalltalk removeKey: #%s!\n", cls); changes_log(buf);
}
WEB char *web_file_out(const char *cls) { oop c = class_called(cls); out_clear(); if (c) { char *t = file_out_class(c); out_str(t); free(t); } return out_done(); }
static bool sends(oop m, oop sym) {
    oop lits = SLOT(m, M_LITERALS);
    for (uint32_t i = 0; i < lits->size; i++) { oop l = SLOT(lits, i); if (l == sym || (!IS_INT(l) && l->cls == classCompiledMethod && sends(l, sym))) return true; }
    return false;
}
/* the methods that send a message, or that implement it, as  Class>>selector */
WEB char *web_find(const char *selector, int senders) {
    Names l = { 0 }; oop sym = new_symbol(selector);
    EACH_CLASS(k) for (int meta = 0; meta < 2; meta++) {
        oop c = meta ? k->cls : k, sels = dict_keys(SLOT(c, C_METHODS)); char *cn = str_cstr(class_name_of(c));
        for (uint32_t i = 0; i < sels->size; i++) if (senders ? sends(dict_at(SLOT(c, C_METHODS), SLOT(sels, i)), sym) : SLOT(sels, i) == sym) {
            char *sn = str_cstr(SLOT(sels, i)), b[512]; snprintf(b, sizeof b, "%s>>%s", cn, sn); free(sn); add_name(&l, new_string(b), "?"); }
        free(cn); } }
    return out_names(&l);
}
/* changes whenever a class comes or goes */
WEB int web_globals(void) { return (int)INT_VAL(SLOT(smalltalk, D_TALLY)); }
WEB char *web_menu(void) {   /* what the packages have added to the System menu */
    oop sm = class_called("SystemMenu"); out_clear(); if (!sm) return out_done();
    oop l = interp_send(sm, new_symbol("labels"), NULL, 0); bool ok = !interp.failed && !IS_INT(l) && l->cls == classArray; interp.failed = false;
    if (ok) for (uint32_t i = 0; i < l->size; i++) { out_oop(SLOT(l, i)); out_add("\x1e", 1); }
    return out_done();
}
WEB char *web_file_in(const char *path) { static char err[600]; err[0] = 0; file_in(path, err, sizeof err); return err; }
WEB void web_collect(void) { gc_collect(); }
