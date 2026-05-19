"use client";
import { useState } from "react";

function countTokens(text: string): number {
  return Math.ceil(text.trim().split(/\s+/).filter(Boolean).length * 1.33);
}

function getSuggestions(text: string): string[] {
  const tips: string[] = [];
  if (text.length > 500) tips.push("Prompt is long — consider splitting into smaller focused prompts.");
  if (/please|kindly|would you mind/i.test(text)) tips.push("Remove polite filler words (please, kindly) — they waste tokens.");
  if (/(repeat|restate|rephrase|say it again)/i.test(text)) tips.push("Avoid asking the model to repeat or restate — redundant tokens.");
  if (/\b(very|really|extremely|absolutely|definitely)\b/i.test(text)) tips.push("Cut intensifiers (very, really, extremely) — they add tokens without value.");
  if (/(as an AI|as a language model)/i.test(text)) tips.push("Remove 'as an AI' disclaimers — unnecessary context tokens.");
  if (text.split("\n").filter(Boolean).length > 10) tips.push("Too many line breaks — consolidate instructions to reduce token overhead.");
  if (tips.length === 0) tips.push("Prompt looks efficient! No obvious token waste detected.");
  return tips;
}

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<{ tokens: number; cost: string; suggestions: string[] } | null>(null);

  function analyze() {
    if (!prompt.trim()) return;
    const tokens = countTokens(prompt);
    const cost = ((tokens / 1000) * 0.002).toFixed(5);
    setResult({ tokens, cost, suggestions: getSuggestions(prompt) });
  }

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-12 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">AI Cost Optimization</span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">Find Hidden Costs in<br />Your AI Prompts</h1>
        <p className="text-[#8b949e] text-lg mb-10 max-w-xl mx-auto">Paste any prompt below. We'll count tokens, estimate API cost, and surface optimization opportunities instantly — for free.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <label className="block text-sm text-[#8b949e] mb-2 font-medium">Your AI Prompt</label>
          <textarea
            className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg p-4 text-[#c9d1d9] text-sm resize-none focus:outline-none focus:border-[#58a6ff] transition-colors"
            rows={6}
            placeholder="Paste your system prompt or user message here..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
          />
          <button
            onClick={analyze}
            className="mt-4 w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >Scan for Cost Leaks</button>
        </div>
        {result && (
          <div className="mt-6 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
            <div className="flex gap-6 mb-4">
              <div className="flex-1 bg-[#0d1117] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#58a6ff]">{result.tokens}</div>
                <div className="text-xs text-[#8b949e] mt-1">Estimated Tokens</div>
              </div>
              <div className="flex-1 bg-[#0d1117] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#58a6ff]">${result.cost}</div>
                <div className="text-xs text-[#8b949e] mt-1">Cost per Call (GPT-4o)</div>
              </div>
            </div>
            <h3 className="text-sm font-semibold text-white mb-3">Optimization Suggestions</h3>
            <ul className="space-y-2">
              {result.suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                  <span className="text-[#f0883e] mt-0.5">▸</span>{s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Unlock Advanced Analysis</h2>
        <p className="text-[#8b949e] text-center text-sm mb-8">Batch scanning, API integration, and team dashboards.</p>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-4xl font-bold text-white mb-1">$29<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] text-sm mb-6">Everything you need to cut AI costs</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {["Unlimited prompt scans","Batch CSV upload & analysis","REST API access","Team dashboard & history","Priority support"].map(f => (
              <li key={f} className="flex items-center gap-2"><span className="text-[#3fb950]">✓</span>{f}</li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >Get Started — $29/mo</a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. Secure checkout via Lemon Squeezy.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            ["How accurate is the token count?", "We use a word-based approximation (words × 1.33) that closely mirrors OpenAI's tiktoken for English text. For production-critical counts, use the official tokenizer."],
            ["Which AI APIs does this support?", "The free scanner works for any text-based prompt. Premium includes cost estimates for GPT-4o, Claude 3, Gemini 1.5, and Mistral models."],
            ["Can I scan prompts in bulk?", "Yes — premium subscribers can upload a CSV of prompts and receive a full cost breakdown and optimization report for each one."]
          ].map(([q, a]) => (
            <div key={q} className="border-b border-[#21262d] pb-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] py-8 border-t border-[#21262d]">
        © {new Date().getFullYear()} AI Prompt Cost Leak Scanner. All rights reserved.
      </footer>
    </main>
  );
}
