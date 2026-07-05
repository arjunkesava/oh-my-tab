/**
 * A small, dependency-free arithmetic evaluator used by the spotlight `calc`
 * command. It intentionally avoids `eval`/`new Function` so untrusted user
 * input can never execute arbitrary code (OWASP A03 – Injection).
 *
 * Supported: numbers (with decimals), + - * / % ^, parentheses, and unary
 * minus/plus. Anything else returns `null`.
 */

type Token =
  | { type: "num"; value: number }
  | { type: "op"; value: OperatorSymbol }
  | { type: "paren"; value: "(" | ")" };

type OperatorSymbol = "+" | "-" | "*" | "/" | "%" | "^";

const OPERATORS: Record<
  OperatorSymbol,
  { precedence: number; associativity: "left" | "right"; apply: (a: number, b: number) => number }
> = {
  "+": { precedence: 1, associativity: "left", apply: (a, b) => a + b },
  "-": { precedence: 1, associativity: "left", apply: (a, b) => a - b },
  "*": { precedence: 2, associativity: "left", apply: (a, b) => a * b },
  "/": { precedence: 2, associativity: "left", apply: (a, b) => a / b },
  "%": { precedence: 2, associativity: "left", apply: (a, b) => a % b },
  "^": { precedence: 3, associativity: "right", apply: (a, b) => a ** b },
};

function isOperator(char: string): char is OperatorSymbol {
  return char === "+" || char === "-" || char === "*" || char === "/" || char === "%" || char === "^";
}

function tokenize(input: string): Token[] | null {
  const normalized = input.replace(/×/g, "*").replace(/÷/g, "/");
  const tokens: Token[] = [];
  let index = 0;

  while (index < normalized.length) {
    const char = normalized[index];

    if (char === " ") {
      index += 1;
      continue;
    }

    if (/[0-9.]/.test(char)) {
      let raw = "";
      while (index < normalized.length && /[0-9.]/.test(normalized[index])) {
        raw += normalized[index];
        index += 1;
      }
      if ((raw.match(/\./g) ?? []).length > 1) {
        return null;
      }
      const value = Number.parseFloat(raw);
      if (Number.isNaN(value)) {
        return null;
      }
      tokens.push({ type: "num", value });
      continue;
    }

    if (isOperator(char)) {
      tokens.push({ type: "op", value: char });
      index += 1;
      continue;
    }

    if (char === "(" || char === ")") {
      tokens.push({ type: "paren", value: char });
      index += 1;
      continue;
    }

    return null;
  }

  return normalizeUnary(tokens);
}

/** Rewrites unary +/- into a binary operation against a leading zero. */
function normalizeUnary(tokens: Token[]): Token[] {
  const result: Token[] = [];

  for (const token of tokens) {
    if (token.type === "op" && (token.value === "-" || token.value === "+")) {
      const previous = result[result.length - 1];
      const isUnary =
        !previous ||
        previous.type === "op" ||
        (previous.type === "paren" && previous.value === "(");
      if (isUnary) {
        result.push({ type: "num", value: 0 });
      }
    }
    result.push(token);
  }

  return result;
}

/** Converts an infix token stream to Reverse Polish Notation. */
function toRpn(tokens: Token[]): Token[] | null {
  const output: Token[] = [];
  const stack: Token[] = [];

  for (const token of tokens) {
    if (token.type === "num") {
      output.push(token);
    } else if (token.type === "op") {
      const current = OPERATORS[token.value];
      while (stack.length > 0) {
        const top = stack[stack.length - 1];
        if (top.type !== "op") {
          break;
        }
        const topOp = OPERATORS[top.value];
        const shouldPop =
          topOp.precedence > current.precedence ||
          (topOp.precedence === current.precedence && current.associativity === "left");
        if (!shouldPop) {
          break;
        }
        output.push(stack.pop() as Token);
      }
      stack.push(token);
    } else if (token.value === "(") {
      stack.push(token);
    } else {
      let foundParen = false;
      while (stack.length > 0) {
        const top = stack.pop() as Token;
        if (top.type === "paren" && top.value === "(") {
          foundParen = true;
          break;
        }
        output.push(top);
      }
      if (!foundParen) {
        return null;
      }
    }
  }

  while (stack.length > 0) {
    const top = stack.pop() as Token;
    if (top.type === "paren") {
      return null;
    }
    output.push(top);
  }

  return output;
}

function evaluateRpn(rpn: Token[]): number | null {
  const stack: number[] = [];

  for (const token of rpn) {
    if (token.type === "num") {
      stack.push(token.value);
      continue;
    }
    if (token.type === "op") {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) {
        return null;
      }
      stack.push(OPERATORS[token.value].apply(a, b));
    }
  }

  if (stack.length !== 1) {
    return null;
  }
  const [result] = stack;
  return Number.isFinite(result) ? result : null;
}

/**
 * Safely evaluates an arithmetic expression. Returns the numeric result, or
 * `null` when the expression is empty or invalid.
 */
export function evaluateExpression(expression: string): number | null {
  const trimmed = expression.trim();
  if (!trimmed) {
    return null;
  }

  const tokens = tokenize(trimmed);
  if (!tokens || tokens.length === 0) {
    return null;
  }

  const rpn = toRpn(tokens);
  if (!rpn) {
    return null;
  }

  return evaluateRpn(rpn);
}
