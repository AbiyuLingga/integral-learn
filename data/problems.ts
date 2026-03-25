export interface Step {
  title: string;
  content: string;
  deepExplanation: { why: string; intuition: string; mistakes: string };
}

export interface Problem {
  id: string;
  question: string;
  questionDisplay: string;
  acceptableAnswers: string[];
  answerDisplay: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  steps: Step[];
}

export interface Subtopic {
  id: string;
  title: string;
  icon: string;
  description: string;
  problems: Problem[];
}

export const subtopics: Subtopic[] = [
  {
    id: 'u-sub',
    title: 'u-Substitution',
    icon: '🔄',
    description: 'Transform integrals by substituting a new variable u.',
    problems: [
      {
        id: 'us-1',
        question: '\\int 2x\\,(x^2+1)^3\\,dx',
        questionDisplay: '\\int 2x\\,(x^2+1)^3\\,dx',
        acceptableAnswers: ['(x^2+1)^4/4+C', '\\frac{(x^2+1)^4}{4}+C', '1/4(x^2+1)^4+C'],
        answerDisplay: '\\dfrac{(x^2+1)^4}{4} + C',
        difficulty: 'Easy',
        steps: [
          {
            title: 'Identify the inner function',
            content: '\\text{Let } u = x^2 + 1',
            deepExplanation: {
              why: 'We choose u = x^2+1 because its derivative 2x already appears in the integrand, making substitution clean.',
              intuition: 'u-substitution is reversing the chain rule. Look for a function whose derivative sits next to it.',
              mistakes: 'A common mistake is choosing u = (x^2+1)^3 — that makes du far more complex.',
            },
          },
          {
            title: 'Differentiate u',
            content: '\\frac{du}{dx} = 2x \\implies du = 2x\\,dx',
            deepExplanation: {
              why: 'We differentiate u to express dx in terms of du, enabling us to fully swap variables.',
              intuition: 'Think of du = 2x dx as a "label swap" — we\'re trading the old variable for the new one.',
              mistakes: 'Don\'t forget the dx on the right side of du = 2x dx.',
            },
          },
          {
            title: 'Substitute into the integral',
            content: '\\int u^3\\,du',
            deepExplanation: {
              why: '2x dx becomes du exactly, and (x^2+1)^3 becomes u^3. The integral is now purely in u.',
              intuition: 'If the substitution works, all x terms vanish completely — a sign you chose u correctly.',
              mistakes: 'If any x remains after substitution, you need to re-examine your choice of u.',
            },
          },
          {
            title: 'Integrate using the power rule',
            content: '\\frac{u^4}{4} + C',
            deepExplanation: {
              why: 'The power rule ∫u^n du = u^(n+1)/(n+1) applies directly here with n=3.',
              intuition: 'Integration raises the exponent by 1 and divides — the reverse of differentiation.',
              mistakes: 'A common error: forgetting to divide by the new exponent (4), writing u^4 + C instead.',
            },
          },
          {
            title: 'Back-substitute',
            content: '\\dfrac{(x^2+1)^4}{4} + C',
            deepExplanation: {
              why: 'The final answer must be in terms of x, the original variable.',
              intuition: 'Always reverse your substitution at the end — u is just a temporary helper.',
              mistakes: 'Leaving the answer as u^4/4 + C is incomplete; always back-substitute.',
            },
          },
        ],
      },
      {
        id: 'us-2',
        question: '\\int x\\sqrt{x^2-4}\\,dx',
        questionDisplay: '\\int x\\sqrt{x^2-4}\\,dx',
        acceptableAnswers: ['(x^2-4)^(3/2)/3+C', '\\frac{(x^2-4)^{3/2}}{3}+C', '1/3(x^2-4)^(3/2)+C'],
        answerDisplay: '\\dfrac{(x^2-4)^{3/2}}{3} + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Let u = inner expression', content: 'u = x^2 - 4', deepExplanation: { why: 'The expression inside the square root is the natural choice for u.', intuition: 'Whenever you see a composite function, the inner part is usually the best choice for u.', mistakes: 'Don\'t substitute u = √(x²−4); substitute the expression inside the root.' } },
          { title: 'Compute du', content: 'du = 2x\\,dx \\implies x\\,dx = \\tfrac{1}{2}du', deepExplanation: { why: 'We need x dx to match the x dx in our integrand.', intuition: 'Solving for x dx gives us the exact piece sitting in the integral.', mistakes: 'Be careful: divide both sides by 2 to isolate x dx.' } },
          { title: 'Substitute', content: '\\tfrac{1}{2}\\int u^{1/2}\\,du', deepExplanation: { why: '√u = u^(1/2), and x dx = du/2 brings in the 1/2 factor.', intuition: 'Rewriting the square root as a power lets us use the power rule directly.', mistakes: 'Don\'t forget the factor of 1/2.' } },
          { title: 'Apply power rule', content: '\\tfrac{1}{2} \\cdot \\dfrac{u^{3/2}}{3/2} + C = \\dfrac{u^{3/2}}{3} + C', deepExplanation: { why: 'Power rule: ∫u^(1/2) du = u^(3/2) / (3/2). Dividing by 3/2 is the same as multiplying by 2/3.', intuition: '1/2 × 2/3 = 1/3, simplifying the coefficient.', mistakes: 'Dividing by 1/2 by mistake instead of 3/2.' } },
          { title: 'Back-substitute', content: '\\dfrac{(x^2-4)^{3/2}}{3} + C', deepExplanation: { why: 'Replace u with x²−4 to return to the original variable.', intuition: 'The answer must make sense in terms of x.', mistakes: 'Forgetting the exponent 3/2 — it\'s not just √(x²−4).' } },
        ],
      },
      {
        id: 'us-3',
        question: '\\int \\frac{\\ln x}{x}\\,dx',
        questionDisplay: '\\int \\frac{\\ln x}{x}\\,dx',
        acceptableAnswers: ['(ln x)^2/2+C', '\\frac{(\\ln x)^2}{2}+C', '1/2(lnx)^2+C'],
        answerDisplay: '\\dfrac{(\\ln x)^2}{2} + C',
        difficulty: 'Medium',
        steps: [
          { title: 'Choose substitution', content: 'u = \\ln x', deepExplanation: { why: 'ln x appears in the numerator and its derivative 1/x is in the denominator.', intuition: 'When a function and its derivative both appear, substitution with that function is ideal.', mistakes: 'Don\'t let the fraction confuse you — focus on what\'s "inside" versus its derivative.' } },
          { title: 'Find du', content: 'du = \\frac{1}{x}\\,dx \\implies \\frac{dx}{x} = du', deepExplanation: { why: 'dx/x = du exactly matches the expression in the integral.', intuition: 'The 1/x dx piece IS du — a perfect substitution.', mistakes: 'Confusing du = (1/x)dx with du = x dx.' } },
          { title: 'Rewrite integral', content: '\\int u\\,du', deepExplanation: { why: 'ln x → u and dx/x → du, giving ∫u du.', intuition: 'The entire integral collapses into the simplest possible form.', mistakes: 'None here if the substitution is done correctly.' } },
          { title: 'Integrate and back-substitute', content: '\\dfrac{u^2}{2} + C = \\dfrac{(\\ln x)^2}{2} + C', deepExplanation: { why: 'Power rule gives u²/2, then replace u = ln x.', intuition: 'This is the same as integrating x, but with u = ln x.', mistakes: 'Writing ln(x²)/2 instead of (ln x)²/2 — these are very different!' } },
        ],
      },
      {
        id: 'us-4',
        question: '\\int \\sin^5 x \\cos x\\,dx',
        questionDisplay: '\\int \\sin^5 x \\cos x\\,dx',
        acceptableAnswers: ['sin^6(x)/6+C', '\\frac{\\sin^6 x}{6}+C', '1/6 sin^6(x)+C'],
        answerDisplay: '\\dfrac{\\sin^6 x}{6} + C',
        difficulty: 'Medium',
        steps: [
          { title: 'Spot the pair', content: 'u = \\sin x, \\quad du = \\cos x\\,dx', deepExplanation: { why: 'cos x is exactly the derivative of sin x — a perfect substitution pair.', intuition: 'Whenever sin^n(x) cos x appears, let u = sin x.', mistakes: 'Don\'t choose u = cos x here; its derivative (−sin x) doesn\'t match.' } },
          { title: 'Substitute', content: '\\int u^5\\,du', deepExplanation: { why: 'sin^5 x → u^5 and cos x dx → du.', intuition: 'The integral becomes a simple power rule problem.', mistakes: 'Keeping sin x in the integral after substituting.' } },
          { title: 'Integrate and back-substitute', content: '\\dfrac{u^6}{6} + C = \\dfrac{\\sin^6 x}{6} + C', deepExplanation: { why: 'Power rule: ∫u^5 du = u^6/6. Replace u = sin x.', intuition: 'Clean, simple power rule application.', mistakes: 'Writing sin(x^6)/6 instead of (sin x)^6/6.' } },
        ],
      },
      {
        id: 'us-5',
        question: '\\int e^{3x}\\,dx',
        questionDisplay: '\\int e^{3x}\\,dx',
        acceptableAnswers: ['e^(3x)/3+C', '\\frac{e^{3x}}{3}+C', '1/3 e^(3x)+C'],
        answerDisplay: '\\dfrac{e^{3x}}{3} + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Let u = exponent', content: 'u = 3x, \\quad du = 3\\,dx', deepExplanation: { why: 'When the exponent is a linear function of x, substitution removes the constant.', intuition: 'Think of it as "unwrapping" the chain rule that was applied to create e^(3x).', mistakes: 'Forgetting to account for the factor of 3 in du.' } },
          { title: 'Rewrite', content: '\\tfrac{1}{3}\\int e^u\\,du', deepExplanation: { why: 'dx = du/3, so we factor out 1/3.', intuition: 'The 1/3 compensates for the "speed" of the inner function.', mistakes: 'Writing ∫e^u du without the 1/3 factor.' } },
          { title: 'Integrate and back-substitute', content: '\\dfrac{e^{3x}}{3} + C', deepExplanation: { why: '∫e^u du = e^u; back-substitute u = 3x.', intuition: 'e^x integrates to itself — just handle the coefficient.', mistakes: 'Writing 3e^(3x) + C (that\'s the derivative, not the integral).' } },
        ],
      },
      {
        id: 'us-6',
        question: '\\int \\frac{x}{x^2+9}\\,dx',
        questionDisplay: '\\int \\frac{x}{x^2+9}\\,dx',
        acceptableAnswers: ['ln(x^2+9)/2+C', '\\frac{1}{2}\\ln(x^2+9)+C', '1/2 ln|x^2+9|+C'],
        answerDisplay: '\\dfrac{1}{2}\\ln(x^2+9) + C',
        difficulty: 'Medium',
        steps: [
          { title: 'Let u = denominator', content: 'u = x^2 + 9, \\quad du = 2x\\,dx', deepExplanation: { why: 'The numerator x dx is half of du = 2x dx.', intuition: 'When the numerator is the derivative of the denominator (up to a constant), use ∫f\'/f = ln|f|.', mistakes: 'Not noticing that x dx = du/2.' } },
          { title: 'Rewrite integral', content: '\\tfrac{1}{2}\\int \\dfrac{du}{u}', deepExplanation: { why: 'x dx = du/2, so we factor out 1/2.', intuition: 'This is the classic ln form: ∫(1/u) du.', mistakes: 'Forgetting the 1/2 factor.' } },
          { title: 'Integrate', content: '\\dfrac{1}{2}\\ln|u| + C = \\dfrac{1}{2}\\ln(x^2+9) + C', deepExplanation: { why: '∫(1/u) du = ln|u|. Since x²+9 > 0 always, absolute value is not needed.', intuition: 'The ln integral is fundamental — recognize the f\'/f pattern.', mistakes: 'Writing ln(x²+9)/x instead of (1/2)ln(x²+9).' } },
        ],
      },
      {
        id: 'us-7',
        question: '\\int x^2 e^{x^3}\\,dx',
        questionDisplay: '\\int x^2 e^{x^3}\\,dx',
        acceptableAnswers: ['e^(x^3)/3+C', '\\frac{e^{x^3}}{3}+C', '1/3 e^(x^3)+C'],
        answerDisplay: '\\dfrac{e^{x^3}}{3} + C',
        difficulty: 'Hard',
        steps: [
          { title: 'Choose u', content: 'u = x^3, \\quad du = 3x^2\\,dx', deepExplanation: { why: 'x² dx is already present, and it\'s 1/3 of du = 3x² dx.', intuition: 'The exponent x³ and its derivative x² appearing together signals u = x³.', mistakes: 'Choosing u = x² makes the substitution messier.' } },
          { title: 'Rewrite', content: '\\tfrac{1}{3}\\int e^u\\,du', deepExplanation: { why: 'x² dx = du/3 from du = 3x² dx.', intuition: 'Factor out 1/3 to isolate the standard ∫e^u du form.', mistakes: 'Forgetting to factor out 1/3.' } },
          { title: 'Integrate and back-substitute', content: '\\dfrac{e^{x^3}}{3} + C', deepExplanation: { why: '∫e^u du = e^u; replace u = x³.', intuition: 'The exponential integrates to itself.', mistakes: 'Writing e^(x²)/3 + C — always use the correct u = x³.' } },
        ],
      },
    ],
  },
  {
    id: 'ibp',
    title: 'Integration by Parts',
    icon: '✖️',
    description: 'Use ∫u dv = uv − ∫v du to integrate products.',
    problems: [
      {
        id: 'ibp-1',
        question: '\\int x e^x\\,dx',
        questionDisplay: '\\int x e^x\\,dx',
        acceptableAnswers: ['xe^x-e^x+C', 'e^x(x-1)+C', '(x-1)e^x+C'],
        answerDisplay: 'e^x(x-1) + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Apply LIATE to choose u and dv', content: 'u = x,\\quad dv = e^x\\,dx', deepExplanation: { why: 'LIATE: Logarithm, Inverse trig, Algebraic (x), Trig, Exponential. Pick the earlier type as u.', intuition: 'We want du (derivative of u) to be simpler than u itself. x → 1 is simpler.', mistakes: 'Choosing u = e^x makes things worse since it doesn\'t simplify.' } },
          { title: 'Compute du and v', content: 'du = dx,\\quad v = e^x', deepExplanation: { why: 'Differentiate u to get du. Integrate dv to get v.', intuition: '∫e^x dx = e^x is a standard result.', mistakes: 'Remember: integrate dv (not differentiate) to find v.' } },
          { title: 'Apply the IBP formula', content: '\\int x e^x\\,dx = xe^x - \\int e^x\\,dx', deepExplanation: { why: 'The formula ∫u dv = uv − ∫v du. Here uv = x·e^x and ∫v du = ∫e^x dx.', intuition: 'IBP trades a hard integral for an easier one.', mistakes: 'Forgetting the minus sign in front of ∫v du.' } },
          { title: 'Evaluate the remaining integral', content: 'xe^x - e^x + C = e^x(x-1) + C', deepExplanation: { why: '∫e^x dx = e^x, then factor out e^x.', intuition: 'The remaining integral is simpler, confirming our u choice was correct.', mistakes: 'Writing +e^x instead of −e^x.' } },
        ],
      },
      {
        id: 'ibp-2',
        question: '\\int x\\ln x\\,dx',
        questionDisplay: '\\int x\\ln x\\,dx',
        acceptableAnswers: ['x^2/2 ln x - x^2/4+C', '\\frac{x^2}{2}\\ln x - \\frac{x^2}{4}+C', 'x^2(2lnx-1)/4+C'],
        answerDisplay: '\\dfrac{x^2}{2}\\ln x - \\dfrac{x^2}{4} + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Choose u = ln x (LIATE)', content: 'u = \\ln x,\\quad dv = x\\,dx', deepExplanation: { why: 'Logarithm comes before Algebraic in LIATE, so ln x is u.', intuition: 'ln x doesn\'t have a clean antiderivative alone, so we let it be differentiated.', mistakes: 'Choosing u = x leads to a harder ∫ln x dx problem.' } },
          { title: 'Find du and v', content: 'du = \\dfrac{1}{x}\\,dx,\\quad v = \\dfrac{x^2}{2}', deepExplanation: { why: 'Derivative of ln x is 1/x; antiderivative of x is x²/2.', intuition: 'du becomes 1/x, which will simplify beautifully with v = x²/2.', mistakes: 'Forgetting to add the /2 when integrating x.' } },
          { title: 'Apply IBP', content: '\\dfrac{x^2}{2}\\ln x - \\int \\dfrac{x^2}{2}\\cdot\\dfrac{1}{x}\\,dx = \\dfrac{x^2}{2}\\ln x - \\tfrac{1}{2}\\int x\\,dx', deepExplanation: { why: 'The ∫v du = ∫(x²/2)(1/x) dx = (1/2)∫x dx, which is simple.', intuition: 'This shows why we chose u = ln x: the resulting integral is just (1/2)∫x dx.', mistakes: 'Simplify x²/2 × 1/x = x/2 carefully.' } },
          { title: 'Integrate and simplify', content: '\\dfrac{x^2}{2}\\ln x - \\dfrac{x^2}{4} + C', deepExplanation: { why: '(1/2)∫x dx = x²/4. Final answer combines both terms.', intuition: 'Factor: x²/2·ln x − x²/4 = (x²/4)(2ln x − 1).', mistakes: 'Writing −x²/2 instead of −x²/4.' } },
        ],
      },
      {
        id: 'ibp-3',
        question: '\\int x^2 e^x\\,dx',
        questionDisplay: '\\int x^2 e^x\\,dx',
        acceptableAnswers: ['x^2 e^x - 2xe^x + 2e^x+C', 'e^x(x^2-2x+2)+C', '(x^2-2x+2)e^x+C'],
        answerDisplay: 'e^x(x^2 - 2x + 2) + C',
        difficulty: 'Medium',
        steps: [
          { title: 'First IBP: u = x², dv = e^x dx', content: 'u=x^2,\\;du=2x\\,dx,\\;v=e^x', deepExplanation: { why: 'x² is algebraic, e^x is exponential — LIATE says choose x² as u.', intuition: 'Each IBP application lowers the power of x by 1.', mistakes: 'Don\'t choose u = e^x; the integral won\'t simplify.' } },
          { title: 'First IBP result', content: 'x^2 e^x - \\int 2x e^x\\,dx', deepExplanation: { why: 'Apply ∫u dv = uv − ∫v du with u=x², v=e^x, du=2x dx.', intuition: 'The remaining integral ∫2xe^x dx still needs IBP — apply it again.', mistakes: 'Forgetting to keep the factor of 2.' } },
          { title: 'Second IBP on ∫2xe^x dx', content: '2(xe^x - e^x)', deepExplanation: { why: 'We already know ∫xe^x dx = e^x(x−1). Multiply by 2.', intuition: 'Repeated IBP systematically reduces polynomial powers.', mistakes: 'Recomputing incorrectly — reuse the known result.' } },
          { title: 'Combine results', content: 'e^x(x^2 - 2x + 2) + C', deepExplanation: { why: 'x²e^x − 2[xe^x − e^x] = x²e^x − 2xe^x + 2e^x = e^x(x²−2x+2).', intuition: 'Factor e^x to present a clean final form.', mistakes: 'Sign errors when distributing the minus sign.' } },
        ],
      },
      {
        id: 'ibp-4',
        question: '\\int \\ln x\\,dx',
        questionDisplay: '\\int \\ln x\\,dx',
        acceptableAnswers: ['x ln x - x+C', 'x(ln x - 1)+C', 'xlnx-x+C'],
        answerDisplay: 'x(\\ln x - 1) + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Trick: write 1 as dv', content: 'u = \\ln x,\\quad dv = 1\\cdot dx', deepExplanation: { why: 'We can\'t directly integrate ln x, but we can differentiate it. Write the integrand as (ln x)·1.', intuition: 'This is a classic IBP trick — multiply by 1 to create a product where dv = dx.', mistakes: 'Trying to integrate ln x directly is the very problem we\'re solving.' } },
          { title: 'du and v', content: 'du = \\tfrac{1}{x}\\,dx,\\quad v = x', deepExplanation: { why: 'Differentiate ln x: 1/x. Integrate 1: x.', intuition: 'v = x is simple, and du = (1/x)dx will cancel the x in v·du = 1 dx.', mistakes: 'Correct — no common mistake here if you follow the formula.' } },
          { title: 'Apply IBP and simplify', content: 'x\\ln x - \\int x \\cdot \\tfrac{1}{x}\\,dx = x\\ln x - \\int 1\\,dx = x\\ln x - x + C', deepExplanation: { why: '∫v du = ∫x·(1/x) dx = ∫1 dx = x. The formula gives x·ln x − x.', intuition: 'The x in v and 1/x in du cancel perfectly — this is why the trick works.', mistakes: 'Writing +x instead of −x.' } },
        ],
      },
      {
        id: 'ibp-5',
        question: '\\int e^x \\sin x\\,dx',
        questionDisplay: '\\int e^x \\sin x\\,dx',
        acceptableAnswers: ['e^x(sinx-cosx)/2+C', '\\frac{e^x(\\sin x - \\cos x)}{2}+C'],
        answerDisplay: '\\dfrac{e^x(\\sin x - \\cos x)}{2} + C',
        difficulty: 'Hard',
        steps: [
          { title: 'IBP #1: u = sin x, dv = e^x dx', content: 'e^x\\sin x - \\int e^x \\cos x\\,dx', deepExplanation: { why: 'Neither function simplifies by differentiation, so either can be u. Choosing sin x is standard.', intuition: 'This will require two IBP applications; the integral will "cycle back" to itself.', mistakes: 'Don\'t switch your choice of u in the second application.' } },
          { title: 'IBP #2: u = cos x, dv = e^x dx', content: 'e^x\\sin x - \\bigl[e^x\\cos x + \\int e^x\\sin x\\,dx\\bigr]', deepExplanation: { why: 'Apply IBP again to ∫e^x cos x dx with u = cos x, dv = e^x dx.', intuition: 'The original integral ∫e^x sin x dx reappears on the right side — this is cyclic IBP.', mistakes: 'Keep the same convention for u throughout both IBP steps.' } },
          { title: 'Algebraic solve (cyclic trick)', content: '2\\int e^x\\sin x\\,dx = e^x(\\sin x - \\cos x)', deepExplanation: { why: 'Move the repeated integral to the left side: I + I = 2I.', intuition: 'This is the "cyclic" trick — treat I as an unknown and solve algebraically.', mistakes: 'Forgetting that the sign of the recycled integral comes from the minus outside the bracket.' } },
          { title: 'Divide and add C', content: '\\dfrac{e^x(\\sin x - \\cos x)}{2} + C', deepExplanation: { why: 'Divide both sides by 2. Always add C after solving algebraically.', intuition: 'The factor 1/2 arises naturally from the cyclic structure.', mistakes: 'Forgetting the +C after dividing.' } },
        ],
      },
    ],
  },
  {
    id: 'trig',
    title: 'Trigonometric Integrals',
    icon: '📐',
    description: 'Integrate powers of sin, cos, tan, and sec using identities.',
    problems: [
      {
        id: 'trig-1',
        question: '\\int \\sin^2 x\\,dx',
        questionDisplay: '\\int \\sin^2 x\\,dx',
        acceptableAnswers: ['x/2 - sin(2x)/4+C', '\\frac{x}{2} - \\frac{\\sin 2x}{4}+C', 'x/2-sin(2x)/4+C'],
        answerDisplay: '\\dfrac{x}{2} - \\dfrac{\\sin 2x}{4} + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Use the half-angle identity', content: '\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}', deepExplanation: { why: 'Even powers of sin/cos cannot be integrated directly by u-sub. We use the power-reduction identity.', intuition: 'cos(2x) = 1 − 2sin²x → rearranged gives sin²x = (1−cos2x)/2.', mistakes: 'Confusing with cos²x = (1+cos2x)/2.' } },
          { title: 'Integrate term by term', content: '\\int \\dfrac{1-\\cos 2x}{2}\\,dx = \\dfrac{x}{2} - \\dfrac{\\sin 2x}{4} + C', deepExplanation: { why: '∫(1/2)dx = x/2 and ∫(cos2x/2)dx = sin(2x)/4 (using u-sub with u=2x).', intuition: 'After identity, the integral becomes straightforward.', mistakes: 'Forgetting to divide by 2 when integrating cos(2x).' } },
        ],
      },
      {
        id: 'trig-2',
        question: '\\int \\sin^3 x\\,dx',
        questionDisplay: '\\int \\sin^3 x\\,dx',
        acceptableAnswers: ['-cosx + cos^3(x)/3+C', '-\\cos x + \\frac{\\cos^3 x}{3}+C', '-cos(x)+cos^3(x)/3+C'],
        answerDisplay: '-\\cos x + \\dfrac{\\cos^3 x}{3} + C',
        difficulty: 'Medium',
        steps: [
          { title: 'Split one sin factor', content: '\\int \\sin^2 x \\cdot \\sin x\\,dx', deepExplanation: { why: 'For odd powers, peel off one sin x and convert the rest using sin²x = 1 − cos²x.', intuition: 'The peeled sin x will become du when we let u = cos x.', mistakes: 'Trying to use a half-angle identity — that works for even powers, not odd.' } },
          { title: 'Apply Pythagorean identity', content: '\\int (1-\\cos^2 x)\\sin x\\,dx', deepExplanation: { why: 'sin²x = 1 − cos²x converts everything to cosines except the sin x needed for du.', intuition: 'We\'re setting up for u = cos x, du = −sin x dx.', mistakes: 'Using cos²x = 1 − sin²x (that\'s the wrong direction).' } },
          { title: 'Let u = cos x', content: 'u = \\cos x,\\;du = -\\sin x\\,dx \\implies \\int -(1-u^2)\\,du', deepExplanation: { why: 'sin x dx = −du, flipping the sign.', intuition: 'The integral is now a polynomial in u — easy to integrate.', mistakes: 'Forgetting the negative sign from du = −sin x dx.' } },
          { title: 'Integrate and back-substitute', content: '-(u - u^3/3) + C = -\\cos x + \\cos^3 x / 3 + C', deepExplanation: { why: '−∫(1−u²) du = −u + u³/3. Replace u = cos x.', intuition: 'Distribute the negative sign carefully.', mistakes: 'Sign errors: −(u − u³/3) = −u + u³/3, not −u − u³/3.' } },
        ],
      },
      {
        id: 'trig-3',
        question: '\\int \\tan x\\,dx',
        questionDisplay: '\\int \\tan x\\,dx',
        acceptableAnswers: ['-ln|cosx|+C', '\\ln|\\sec x|+C', 'ln|sec(x)|+C', '-ln|cos(x)|+C'],
        answerDisplay: '\\ln|\\sec x| + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Rewrite as sin/cos', content: '\\int \\dfrac{\\sin x}{\\cos x}\\,dx', deepExplanation: { why: 'tan x = sin x / cos x. Rewriting reveals the f\'/f logarithm pattern.', intuition: 'Look for the numerator being the derivative of the denominator.', mistakes: 'Trying to integrate tan x without rewriting leads nowhere.' } },
          { title: 'Let u = cos x', content: 'u = \\cos x,\\;du = -\\sin x\\,dx', deepExplanation: { why: 'The numerator sin x dx = −du.', intuition: 'This transforms the integral into −∫(1/u) du.', mistakes: 'Forgetting the negative sign on du.' } },
          { title: 'Integrate and back-substitute', content: '-\\ln|\\cos x| + C = \\ln|\\sec x| + C', deepExplanation: { why: '−∫(1/u) du = −ln|u|. Then −ln|cos x| = ln|1/cos x| = ln|sec x|.', intuition: 'Both forms are equivalent; ln|sec x| is the conventional form.', mistakes: 'Writing ln|cos x| without the negative sign.' } },
        ],
      },
      {
        id: 'trig-4',
        question: '\\int \\sec^2 x \\tan x\\,dx',
        questionDisplay: '\\int \\sec^2 x \\tan x\\,dx',
        acceptableAnswers: ['tan^2(x)/2+C', '\\frac{\\tan^2 x}{2}+C', 'sec^2(x)/2+C', '\\frac{\\sec^2 x}{2}+C'],
        answerDisplay: '\\dfrac{\\tan^2 x}{2} + C',
        difficulty: 'Medium',
        steps: [
          { title: 'Let u = tan x', content: 'u = \\tan x,\\;du = \\sec^2 x\\,dx', deepExplanation: { why: 'sec²x is the derivative of tan x — a perfect u-substitution pair.', intuition: 'Whenever sec²x appears next to a function of tan x, let u = tan x.', mistakes: 'Alternatively u = sec x works too: try and compare.' } },
          { title: 'Substitute and integrate', content: '\\int u\\,du = \\dfrac{u^2}{2} + C', deepExplanation: { why: 'After substitution the integral is simply ∫u du.', intuition: 'Simple power rule result.', mistakes: 'None. Keep it clean.' } },
          { title: 'Back-substitute', content: '\\dfrac{\\tan^2 x}{2} + C', deepExplanation: { why: 'Replace u = tan x.', intuition: 'Note: using u = sec x gives sec²x/2 + C, which differs by a constant — both are correct.', mistakes: 'sec²x/2 and tan²x/2 differ by 1/2, an absorbed constant.' } },
        ],
      },
      {
        id: 'trig-5',
        question: '\\int \\cos^2 x\\,dx',
        questionDisplay: '\\int \\cos^2 x\\,dx',
        acceptableAnswers: ['x/2 + sin(2x)/4+C', '\\frac{x}{2} + \\frac{\\sin 2x}{4}+C'],
        answerDisplay: '\\dfrac{x}{2} + \\dfrac{\\sin 2x}{4} + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Use half-angle identity', content: '\\cos^2 x = \\dfrac{1+\\cos 2x}{2}', deepExplanation: { why: 'cos(2x) = 2cos²x − 1 → rearranged: cos²x = (1+cos2x)/2.', intuition: 'Parallel to sin²x identity, but with a + sign.', mistakes: 'Mixing up the signs: sin²x has (1−cos2x)/2, cos²x has (1+cos2x)/2.' } },
          { title: 'Integrate term by term', content: '\\dfrac{x}{2} + \\dfrac{\\sin 2x}{4} + C', deepExplanation: { why: '∫(1+cos2x)/2 dx = x/2 + sin(2x)/4.', intuition: 'Identical technique to sin²x except the sign on sin(2x) is positive.', mistakes: 'Writing −sin(2x)/4 (that\'s the sin² case).' } },
        ],
      },
      {
        id: 'trig-6',
        question: '\\int \\sin x \\cos x\\,dx',
        questionDisplay: '\\int \\sin x \\cos x\\,dx',
        acceptableAnswers: ['sin^2(x)/2+C', '\\frac{\\sin^2 x}{2}+C', '-cos^2(x)/2+C', 'sin^2x/2+C'],
        answerDisplay: '\\dfrac{\\sin^2 x}{2} + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Let u = sin x', content: 'u = \\sin x,\\;du = \\cos x\\,dx', deepExplanation: { why: 'cos x is the derivative of sin x — clean u-substitution.', intuition: 'Alternatively use the identity sin x cos x = sin(2x)/2 and integrate directly.', mistakes: 'Both methods give equivalent answers (up to a constant difference).' } },
          { title: 'Integrate', content: '\\int u\\,du = \\dfrac{u^2}{2} + C = \\dfrac{\\sin^2 x}{2} + C', deepExplanation: { why: 'Power rule gives u²/2; back-substitute u = sin x.', intuition: 'Simple and clean. Alternatively: sin(2x)/2 integrates to −cos(2x)/4 = (sin²x−cos²x)/4 — same family of answers.', mistakes: 'Don\'t confuse this with ∫sin(x²) dx, which is much harder.' } },
        ],
      },
    ],
  },
  {
    id: 'partial',
    title: 'Partial Fractions',
    icon: '➗',
    description: 'Decompose rational functions to integrate them easily.',
    problems: [
      {
        id: 'pf-1',
        question: '\\int \\dfrac{1}{x^2-1}\\,dx',
        questionDisplay: '\\int \\dfrac{1}{x^2-1}\\,dx',
        acceptableAnswers: ['1/2 ln|x-1| - 1/2 ln|x+1|+C', '\\frac{1}{2}\\ln\\left|\\frac{x-1}{x+1}\\right|+C', 'ln|(x-1)/(x+1)|/2+C'],
        answerDisplay: '\\dfrac{1}{2}\\ln\\left|\\dfrac{x-1}{x+1}\\right| + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Factor the denominator', content: 'x^2-1 = (x-1)(x+1)', deepExplanation: { why: 'We factor to identify the partial fraction denominators.', intuition: 'Difference of squares: a²−b² = (a−b)(a+b).', mistakes: 'Don\'t try to integrate before factoring.' } },
          { title: 'Set up partial fractions', content: '\\dfrac{1}{(x-1)(x+1)} = \\dfrac{A}{x-1} + \\dfrac{B}{x+1}', deepExplanation: { why: 'Each linear factor gets its own fraction with a constant numerator.', intuition: 'We\'re "un-adding" the fractions to make them individually integrable.', mistakes: 'Putting A and B in the numerator (not the denominator).' } },
          { title: 'Solve for A and B', content: 'A = \\tfrac{1}{2},\\quad B = -\\tfrac{1}{2}', deepExplanation: { why: 'Multiply both sides by (x−1)(x+1): 1 = A(x+1) + B(x−1). Plug in x=1: A=1/2. Plug x=−1: B=−1/2.', intuition: 'The "cover-up" method: cover the factor and evaluate the rest at the root.', mistakes: 'Solving for A with x=−1 (that\'s what B is for).' } },
          { title: 'Integrate each term', content: '\\dfrac{1}{2}\\ln|x-1| - \\dfrac{1}{2}\\ln|x+1| + C = \\dfrac{1}{2}\\ln\\left|\\dfrac{x-1}{x+1}\\right| + C', deepExplanation: { why: '∫1/(x−a) dx = ln|x−a|. Apply to each term.', intuition: 'Use log laws to combine: ln A − ln B = ln(A/B).', mistakes: 'Forgetting absolute values inside the logarithm.' } },
        ],
      },
      {
        id: 'pf-2',
        question: '\\int \\dfrac{3x+5}{(x+1)(x+2)}\\,dx',
        questionDisplay: '\\int \\dfrac{3x+5}{(x+1)(x+2)}\\,dx',
        acceptableAnswers: ['2ln|x+1| + ln|x+2|+C', '\\ln(x+1)^2 + \\ln|x+2|+C', '2ln|x+1|+ln|x+2|+C'],
        answerDisplay: '2\\ln|x+1| + \\ln|x+2| + C',
        difficulty: 'Medium',
        steps: [
          { title: 'Set up decomposition', content: '\\dfrac{3x+5}{(x+1)(x+2)} = \\dfrac{A}{x+1} + \\dfrac{B}{x+2}', deepExplanation: { why: 'Two distinct linear factors give two partial fractions.', intuition: 'The degree of the numerator (1) is less than the denominator (2) — proper fraction, no polynomial part needed.', mistakes: 'If degree of numerator ≥ denominator, do polynomial division first.' } },
          { title: 'Solve for A and B', content: '3x+5 = A(x+2) + B(x+1)\\\\x=-1:\\;A=2,\\quad x=-2:\\;B=1', deepExplanation: { why: 'Multiply both sides by (x+1)(x+2), then substitute roots to find each constant.', intuition: 'Each root zeroes out all terms except one, isolating the unknown.', mistakes: 'Arithmetic errors when substituting. Double-check.' } },
          { title: 'Integrate', content: '2\\ln|x+1| + \\ln|x+2| + C', deepExplanation: { why: '∫2/(x+1) dx = 2ln|x+1| and ∫1/(x+2) dx = ln|x+2|.', intuition: 'Each term is a standard ln-type integral.', mistakes: 'Forgetting the coefficient A in front of ln.' } },
        ],
      },
      {
        id: 'pf-3',
        question: '\\int \\dfrac{1}{x(x+1)}\\,dx',
        questionDisplay: '\\int \\dfrac{1}{x(x+1)}\\,dx',
        acceptableAnswers: ['ln|x| - ln|x+1|+C', '\\ln\\left|\\dfrac{x}{x+1}\\right|+C', 'ln|x/(x+1)|+C'],
        answerDisplay: '\\ln\\left|\\dfrac{x}{x+1}\\right| + C',
        difficulty: 'Easy',
        steps: [
          { title: 'Decompose', content: '\\dfrac{1}{x(x+1)} = \\dfrac{1}{x} - \\dfrac{1}{x+1}', deepExplanation: { why: 'A = 1/1 = 1 (cover x, evaluate at 0) and B = 1/(−1) = −1 (cover x+1, evaluate at −1).', intuition: 'The cover-up method gives A and B in one step each.', mistakes: 'Sign error on B: B = 1/(0+1−1+1)... use x=−1 carefully.' } },
          { title: 'Integrate', content: '\\ln|x| - \\ln|x+1| + C = \\ln\\left|\\dfrac{x}{x+1}\\right| + C', deepExplanation: { why: '∫(1/x)dx = ln|x|, ∫1/(x+1)dx = ln|x+1|.', intuition: 'Logarithm subtraction simplifies to a single log.', mistakes: 'Forgetting absolute values.' } },
        ],
      },
      {
        id: 'pf-4',
        question: '\\int \\dfrac{x^2+1}{x(x-1)^2}\\,dx',
        questionDisplay: '\\int \\dfrac{x^2+1}{x(x-1)^2}\\,dx',
        acceptableAnswers: ['-1/x + 2ln|x-1| - 2/(x-1)+C', '\\ln|x| - \\frac{2}{x-1} + \\text{...}'],
        answerDisplay: '\\ln|x| + \\ln|x-1| - \\dfrac{2}{x-1} + C',
        difficulty: 'Hard',
        steps: [
          { title: 'Identify repeated linear factor', content: '\\dfrac{x^2+1}{x(x-1)^2} = \\dfrac{A}{x} + \\dfrac{B}{x-1} + \\dfrac{C}{(x-1)^2}', deepExplanation: { why: 'Repeated linear factor (x−1)² requires both (x−1) and (x−1)² in the decomposition.', intuition: 'Each power of the repeated factor contributes its own partial fraction.', mistakes: 'Using only B/(x−1) without C/(x−1)² is the most common mistake here.' } },
          { title: 'Solve: multiply and match', content: 'x^2+1 = A(x-1)^2 + Bx(x-1) + Cx\\\\x=0:\\;A=1,\\;x=1:\\;C=2,\\;\\text{coeff of }x^2:\\;B=0', deepExplanation: { why: 'Substituting roots finds A and C. Matching x² coefficients gives B.', intuition: 'Three unknowns need three equations — roots provide two, coefficient matching provides the third.', mistakes: 'Not using coefficient matching for B when roots don\'t isolate it.' } },
          { title: 'Integrate', content: '\\ln|x| - \\dfrac{2}{x-1} + C', deepExplanation: { why: '∫(1/x)dx = ln|x|, ∫2/(x−1)² dx = −2/(x−1) (using power rule with u=x−1).', intuition: '(x−1)^(−2) integrates to (x−1)^(−1)/(−1) = −1/(x−1), times 2 gives −2/(x−1).', mistakes: 'Integrating 2/(x−1)² as 2ln|x−1| — that formula only works for the first power.' } },
        ],
      },
      {
        id: 'pf-5',
        question: '\\int \\dfrac{2x+1}{x^2+x-6}\\,dx',
        questionDisplay: '\\int \\dfrac{2x+1}{x^2+x-6}\\,dx',
        acceptableAnswers: ['ln|x^2+x-6|+C', '\\ln|x^2+x-6|+C', 'ln|x^2+x-6| + C'],
        answerDisplay: '\\ln|x^2+x-6| + C',
        difficulty: 'Medium',
        steps: [
          { title: 'Check the numerator vs. denominator derivative', content: '\\frac{d}{dx}(x^2+x-6) = 2x+1', deepExplanation: { why: 'The numerator is exactly the derivative of the denominator — this is an f\'/f type integral.', intuition: 'Always check: if numerator = d/dx(denominator), the integral is ln|denominator| + C directly.', mistakes: 'Setting up full partial fractions when the shortcut applies wastes time.' } },
          { title: 'Apply the ln rule directly', content: '\\int \\dfrac{2x+1}{x^2+x-6}\\,dx = \\ln|x^2+x-6| + C', deepExplanation: { why: '∫f\'(x)/f(x) dx = ln|f(x)| + C is the fundamental logarithm rule.', intuition: 'This is just u-substitution with u = x²+x−6, du = (2x+1)dx in disguise.', mistakes: 'Forgetting absolute value signs inside the logarithm.' } },
        ],
      },
    ],
  },
  {
    id: 'definite',
    title: 'Definite Integrals',
    icon: '📊',
    description: 'Apply the Fundamental Theorem of Calculus to evaluate areas.',
    problems: [
      {
        id: 'def-1',
        question: '\\int_0^1 x^3\\,dx',
        questionDisplay: '\\int_0^1 x^3\\,dx',
        acceptableAnswers: ['1/4', '0.25'],
        answerDisplay: '\\dfrac{1}{4}',
        difficulty: 'Easy',
        steps: [
          { title: 'Find the antiderivative', content: 'F(x) = \\dfrac{x^4}{4}', deepExplanation: { why: 'Power rule: ∫x³ dx = x⁴/4. This is the antiderivative (omit C for definite integrals).', intuition: 'For definite integrals, C cancels out: F(b)−C − (F(a)−C) = F(b)−F(a).', mistakes: 'Don\'t forget to apply the limits after finding F(x).' } },
          { title: 'Apply limits via FTC', content: 'F(1) - F(0) = \\dfrac{1}{4} - 0 = \\dfrac{1}{4}', deepExplanation: { why: 'Fundamental Theorem of Calculus: ∫ₐᵇ f(x)dx = F(b) − F(a).', intuition: 'This gives the net signed area under x³ from x=0 to x=1.', mistakes: 'Evaluating F(0) − F(1) instead of F(1) − F(0).' } },
        ],
      },
      {
        id: 'def-2',
        question: '\\int_0^{\\pi} \\sin x\\,dx',
        questionDisplay: '\\int_0^{\\pi} \\sin x\\,dx',
        acceptableAnswers: ['2', '2.0'],
        answerDisplay: '2',
        difficulty: 'Easy',
        steps: [
          { title: 'Antiderivative of sin x', content: 'F(x) = -\\cos x', deepExplanation: { why: 'The antiderivative of sin x is −cos x (since d/dx(−cos x) = sin x).', intuition: 'Memorize: ∫sin x dx = −cos x. The negative sign is easy to forget.', mistakes: 'Writing F(x) = cos x (missing the negative sign).' } },
          { title: 'Evaluate at limits', content: '[-\\cos x]_0^{\\pi} = -\\cos\\pi - (-\\cos 0) = 1+1 = 2', deepExplanation: { why: 'cos π = −1, cos 0 = 1. So: −(−1) − (−1) = 1 + 1 = 2.', intuition: 'sin x is positive on [0,π], so the area is positive and equals 2.', mistakes: 'Sign errors with double negatives: −cos π = −(−1) = +1.' } },
        ],
      },
      {
        id: 'def-3',
        question: '\\int_1^e \\dfrac{1}{x}\\,dx',
        questionDisplay: '\\int_1^e \\dfrac{1}{x}\\,dx',
        acceptableAnswers: ['1', '1.0', 'ln(e)-ln(1)'],
        answerDisplay: '1',
        difficulty: 'Easy',
        steps: [
          { title: 'Antiderivative of 1/x', content: 'F(x) = \\ln x', deepExplanation: { why: '∫(1/x)dx = ln|x|. Since x > 0 on [1,e], we write ln x.', intuition: 'This is one of the most fundamental integrals in calculus.', mistakes: 'Don\'t write x^0/0 — the power rule breaks down at n=−1.' } },
          { title: 'Evaluate at limits', content: '\\ln e - \\ln 1 = 1 - 0 = 1', deepExplanation: { why: 'ln e = 1 (by definition of e) and ln 1 = 0 (since e^0 = 1).', intuition: 'The area under 1/x from 1 to e equals exactly 1 — this is actually the definition of e.', mistakes: 'Computing ln e as "unknown" — remember ln e = 1 always.' } },
        ],
      },
      {
        id: 'def-4',
        question: '\\int_0^2 (3x^2 - 2x + 1)\\,dx',
        questionDisplay: '\\int_0^2 (3x^2 - 2x + 1)\\,dx',
        acceptableAnswers: ['6', '6.0'],
        answerDisplay: '6',
        difficulty: 'Medium',
        steps: [
          { title: 'Find antiderivative term by term', content: 'F(x) = x^3 - x^2 + x', deepExplanation: { why: '∫3x² dx = x³, ∫−2x dx = −x², ∫1 dx = x. Combine.', intuition: 'Linearity of integration: integrate each term separately.', mistakes: 'Applying the power rule to 1 incorrectly — ∫1 dx = x, not 0.' } },
          { title: 'Evaluate at limits', content: 'F(2)-F(0) = (8-4+2) - 0 = 6', deepExplanation: { why: 'F(2) = 8−4+2 = 6, F(0) = 0.', intuition: 'The net area under the polynomial from x=0 to x=2.', mistakes: 'Forgetting to subtract F(0) — always evaluate both limits.' } },
        ],
      },
      {
        id: 'def-5',
        question: '\\int_0^2 e^x\\,dx',
        questionDisplay: '\\int_0^2 e^x\\,dx',
        acceptableAnswers: ['e^2-1', 'e^2 - 1'],
        answerDisplay: 'e^2 - 1',
        difficulty: 'Medium',
        steps: [
          { title: 'Antiderivative of e^x', content: 'F(x) = e^x', deepExplanation: { why: 'e^x is its own derivative and antiderivative.', intuition: 'The exponential function is uniquely self-referential — a fundamental fact of calculus.', mistakes: 'Writing F(x) = xe^x (that comes from IBP for ∫xe^x dx, not ∫e^x dx).' } },
          { title: 'Apply FTC', content: '[e^x]_0^2 = e^2 - e^0 = e^2 - 1', deepExplanation: { why: 'e^2 − e^0 = e^2 − 1. Leave in exact form.', intuition: 'e^2 ≈ 7.39, so ∫₀²e^x dx ≈ 6.39. The area under the exponential is growing rapidly.', mistakes: 'Writing e^2 − 0 instead of e^2 − e^0 = e^2 − 1.' } },
        ],
      },
    ],
  },
];

export const getSubtopic = (id: string) => subtopics.find(s => s.id === id);
export const getProblem = (subtopicId: string, problemId: string) =>
  getSubtopic(subtopicId)?.problems.find(p => p.id === problemId);
