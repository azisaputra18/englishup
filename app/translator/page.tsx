"use client";

import { useState, useEffect } from "react";
import {
  Mic,
  Volume2,
  Copy,
  ArrowLeftRight,
} from "lucide-react";

export default function TranslatorPage() {
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("id");

  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const translate = async () => {
    if (!input.trim()) return;

    try {
     const res = await fetch(
  `https://api.mymemory.translated.net/get?q=${encodeURIComponent(input)}&langpair=${sourceLang}|${targetLang}`
);

const data = await res.json();

setResult(data.responseData.translatedText);
    } catch (err) {
      console.error(err);
    }
  };

useEffect(() => {
    if (!input.trim()) {
        setResult("");
        return;
    }

    const timeout = setTimeout(() => {
        translate();
    }, 500);

    return () => clearTimeout(timeout);
    }, [input, sourceLang, targetLang]);

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);

    setInput(result);
    setResult(input);
  };

  const speak = (
    text: string,
    lang: string
  ) => {
    if (!text) return;

    const utterance =
      new SpeechSynthesisUtterance(text);

    utterance.lang =
      lang === "en"
        ? "en-US"
        : "id-ID";

    speechSynthesis.speak(utterance);
  };

  const copyText = async () => {
    if (!result) return;

    await navigator.clipboard.writeText(
      result
    );
  };

  const startListening = () => {
    const SpeechRecognition =
      (window as any)
        .SpeechRecognition ||
      (window as any)
        .webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition not supported"
      );
      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.lang =
      sourceLang === "en"
        ? "en-US"
        : "id-ID";

    recognition.start();

    recognition.onresult = (event: any) => {
      const transcript =
        event.results[0][0].transcript;

      setInput(transcript);
    };
  };

  return (
    <div
      className="min-h-screen pt-24 pb-20 px-4"
      style={{
        background:
          "linear-gradient(135deg,#0a0f1e 0%,#0d1b3e 50%,#0a0f1e 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white mb-3">
            Translator
          </h1>

          <p className="text-gray-400">
            Translate, listen and practice pronunciation.
          </p>
        </div>

        {/* Languages */}

        <div className="flex justify-center items-center gap-4 mb-8">

          <select
            value={sourceLang}
            onChange={(e) =>
              setSourceLang(e.target.value)
            }
            className="px-4 py-2 rounded-lg bg-white/5 text-white border border-white/10"
          >
            <option value="en">
              English
            </option>

            <option value="id">
              Indonesia
            </option>
          </select>

          <button
            onClick={swapLanguages}
            className="p-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10"
          >
            <ArrowLeftRight size={18} />
          </button>

          <select
            value={targetLang}
            onChange={(e) =>
              setTargetLang(e.target.value)
            }
            className="px-4 py-2 rounded-lg bg-white/5 text-white border border-white/10"
          >
            <option value="id">
              Indonesia
            </option>

            <option value="en">
              English
            </option>
          </select>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Input */}

          <div
            className="rounded-2xl p-6"
            style={{
              background:
                "rgba(255,255,255,0.04)",
              border:
                "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <textarea
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              placeholder="Type something..."
              className="w-full h-52 bg-transparent text-white outline-none resize-none"
            />

            <div className="flex gap-3 mt-4">

              <button
                onClick={startListening}
                className="p-2 rounded-lg bg-blue-500/20 text-blue-300"
              >
                <Mic size={18} />
              </button>

              <button
                onClick={() =>
                  speak(
                    input,
                    sourceLang
                  )
                }
                className="p-2 rounded-lg bg-blue-500/20 text-blue-300"
              >
                <Volume2 size={18} />
              </button>

            </div>
          </div>

          {/* Result */}

          <div
            className="rounded-2xl p-6"
            style={{
              background:
                "rgba(255,255,255,0.04)",
              border:
                "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="h-52 text-white whitespace-pre-wrap">
              {result}
            </div>

            <div className="flex gap-3 mt-4">

              <button
                onClick={copyText}
                className="p-2 rounded-lg bg-green-500/20 text-green-300"
              >
                <Copy size={18} />
              </button>

              <button
                onClick={() =>
                  speak(
                    result,
                    targetLang
                  )
                }
                className="p-2 rounded-lg bg-green-500/20 text-green-300"
              >
                <Volume2 size={18} />
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}