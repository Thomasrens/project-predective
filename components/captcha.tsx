"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RefreshCw } from "lucide-react";

interface CaptchaProps {
  onVerify: (isValid: boolean) => void;
}

function generateMathCaptcha() {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  const operators = ["+", "-", "*"];
  const operator = operators[Math.floor(Math.random() * operators.length)];

  let answer: number;
  switch (operator) {
    case "+":
      answer = num1 + num2;
      break;
    case "-":
      answer = num1 - num2;
      break;
    case "*":
      answer = num1 * num2;
      break;
    default:
      answer = num1 + num2;
  }

  return {
    question: `${num1} ${operator} ${num2} = ?`,
    answer: answer.toString(),
  };
}

export function Captcha({ onVerify }: CaptchaProps) {
  const [captcha, setCaptcha] = useState({ question: "", answer: "" });
  const [userAnswer, setUserAnswer] = useState("");
  const [error, setError] = useState("");

  const refreshCaptcha = useCallback(() => {
    setCaptcha(generateMathCaptcha());
    setUserAnswer("");
    setError("");
    onVerify(false);
  }, [onVerify]);

  useEffect(() => {
    refreshCaptcha();
  }, [refreshCaptcha]);

  const handleVerify = () => {
    if (userAnswer.trim() === captcha.answer) {
      setError("");
      onVerify(true);
    } else {
      setError("Incorrect answer. Please try again.");
      onVerify(false);
      refreshCaptcha();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-muted rounded-md p-3 text-center font-mono text-lg font-semibold text-foreground select-none">
          {captcha.question}
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={refreshCaptcha}
          className="shrink-0 bg-transparent"
        >
          <RefreshCw className="h-4 w-4" />
          <span className="sr-only">Refresh CAPTCHA</span>
        </Button>
      </div>
      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="Enter answer"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          className="flex-1"
        />
        <Button type="button" variant="secondary" onClick={handleVerify}>
          Verify
        </Button>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
