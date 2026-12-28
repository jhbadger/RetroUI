"What the browser desktop adds to mini-smalltalk.  It is filed in after the kernel, and is not written to the changes file."

Object subclass: #BrowserJob
	instanceVariableNames: 'method receiver arguments result done'
	classVariableNames: ''
	category: 'System-Browser Desktop'!

BrowserJob comment: 'What is being evaluated for a window of the desktop.  Each runs as a process of its own, so that it can be stopped, and so that it can wait for an answer.  The virtual machine makes them (web.c), and reads the result.'!

!BrowserJob methodsFor: 'running'!
run
	result := method valueWithReceiver: receiver arguments: arguments.
	done := true! !

!SystemDictionary methodsFor: 'tools'!
promptFor: aTitle default: aString
	"ask the user for a line of text: the String, or nil if they cancelled or there is nobody to ask"
	| box |
	box := Array with: nil with: Semaphore new.
	(self primAsk: aTitle default: aString for: box) ifFalse: [^nil].
	(box at: 2) wait.
	^box at: 1!
primAsk: aTitle default: aString for: aBox
	"the answer is put in aBox, whose semaphore is then signalled"
	<primitive: 1000>
	^false! !
