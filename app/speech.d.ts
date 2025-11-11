interface SpeechRecognition extends EventTarget { lang: string; continuous: boolean; interimResults: boolean; start(): void; stop(): void; onresult: (e: SpeechRecognitionEvent) => any; onend: () => any }
interface SpeechRecognitionAlternative { transcript: string }
interface SpeechRecognitionResult { isFinal: boolean; 0: SpeechRecognitionAlternative }
interface SpeechRecognitionResultList { length: number; [index: number]: SpeechRecognitionResult }
interface SpeechRecognitionEvent extends Event { resultIndex: number; results: SpeechRecognitionResultList }
interface Window { webkitSpeechRecognition?: { new(): SpeechRecognition }; SpeechRecognition?: { new(): SpeechRecognition } }