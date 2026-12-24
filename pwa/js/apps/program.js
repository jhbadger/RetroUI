// A finished Builder program, run from the desktop.
import { launch } from "../app.js";
import { alert } from "../dialogs.js";
import * as fs from "../fs.js";
import { programIcon } from "../shell.js";
import { Project } from "./builder-model.js";
import { runProgram } from "./builder-run.js";

export async function runFile(path) {
  let project;
  try {
    project = new Project(JSON.parse(await fs.text(path)));
  } catch (e) {
    return alert(`“${fs.stem(path)}” could not be started.\n\n${e.message}`, { icon: "stop" });
  }
  const { image, name } = await programIcon(path);
  return launch({ id: "program:" + path, name, icon: "builder", image, about: "Made with Builder.", load: async () => ({ default: async (app) => {
    app.staysOpen = true;
    let told = 0;
    const run = await runProgram(project, { app, onend: () => app.end(), onerror: (message, form, line) => {
      if (told++ < 3) alert(`${name} has run into a mistake${line ? ` in line ${line} of ${project.formObject(form)}` : ""}.\n\n${message}`, { icon: "stop" });
    } });
    app.onEnd(() => run.stop());
    if (run.over) app.end();
  } }) });
}
