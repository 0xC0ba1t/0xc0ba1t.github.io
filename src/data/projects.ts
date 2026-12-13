export type Field = "cream" | "sea" | "night" | "lamp" | "blush";

export interface Project {
  slug: string;
  name: string;
  kind: string;
  line: string;
  body: string[];
  stack: string[];
  links: { label: string; href: string }[];
  field: Field;
  big: boolean;
}

const gh = (r: string) => `https://github.com/0xC0ba1t/${r}`;

export const projects: Project[] = [
  {
    slug: "zero",
    name: "zero",
    kind: "Operating system",
    line: "My own OS, written in Rust. It runs DOOM.",
    body: [
      "zero has a desktop with windows, it can run more than one thing at once, it keeps files on disk after a reboot, and it talks to a network. I gave it its own scripting language too.",
      "And yes, it runs DOOM. I'm still pretty happy about that one.",
    ],
    stack: ["Rust"],
    links: [{ label: "Source", href: gh("zero") }],
    field: "cream",
    big: true,
  },
  {
    slug: "sigil",
    name: "Sigil",
    kind: "Publishing network",
    line: "A network for publishing where you can't sneak in an edit later.",
    body: [
      "Every post goes into a signed log that you can only add to. If someone changes an old post, the log stops checking out, and anyone can see it.",
      "I wrote the spec in LaTeX, then built it in Rust, with the verifier and client in Go.",
    ],
    stack: ["Rust", "Go", "LaTeX"],
    links: [
      { label: "Spec", href: gh("sigil-spec") },
      { label: "Code", href: gh("sigil-impl") },
    ],
    field: "sea",
    big: true,
  },
  {
    slug: "snapdragonllm",
    name: "SnapdragonLLM",
    kind: "Language model",
    line: "A small language model, tokenizer and training code included.",
    body: [
      "I wanted to know what's actually inside these things, so I wrote the tokenizer, the model and the training loop myself.",
      "The config goes up to 528M parameters. The one I trained and tested is 25M, on two T4 GPUs.",
    ],
    stack: ["Python", "PyTorch"],
    links: [{ label: "Source", href: gh("SnapdragonLLM") }],
    field: "lamp",
    big: true,
  },
  {
    slug: "prettyprint",
    name: "prettyprint",
    kind: "Image model",
    line: "Text to image, the Stable Diffusion way, written from scratch.",
    body: [
      "It has the whole chain: autoencoder, text encoder, UNet, samplers, LoRA and inpainting. I wrote each part myself.",
      "I kept it small enough to train on one T4.",
    ],
    stack: ["Python", "PyTorch"],
    links: [{ label: "Source", href: gh("prettyprint") }],
    field: "night",
    big: true,
  },
  {
    slug: "loom",
    name: "Loom",
    kind: "App",
    line: "A moodboard canvas for your phone, browser and desktop.",
    body: [
      "Loom is a big canvas you pin pictures and notes onto. The Android app is React Native with Expo, the desktop one is Electron, and there's a web version.",
      "If you sign in, your boards sync through a small backend on Vercel.",
    ],
    stack: ["TypeScript", "React Native", "Expo", "Electron"],
    links: [
      { label: "Open Loom", href: "https://loom.vercel.app" },
      { label: "Source", href: gh("loom") },
    ],
    field: "blush",
    big: true,
  },
  {
    slug: "simple-vm",
    name: "simple-vm",
    kind: "Virtual machine",
    line: "A small virtual machine in Rust.",
    body: ["I wrote this to learn how a virtual machine runs code. It's small."],
    stack: ["Rust"],
    links: [{ label: "Source", href: gh("simple-vm") }],
    field: "cream",
    big: false,
  },
  {
    slug: "pastpapers-browser",
    name: "Past papers",
    kind: "Web app",
    line: "A quicker way to flip through exam past papers.",
    body: ["A small site for browsing past papers without digging through folders."],
    stack: ["TypeScript"],
    links: [
      { label: "Open it", href: "https://pastpapers-browser.vercel.app" },
      { label: "Source", href: gh("pastpapers-browser") },
    ],
    field: "lamp",
    big: false,
  },
  {
    slug: "conway",
    name: "Conway",
    kind: "Toy",
    line: "The Game of Life, in React and Tailwind.",
    body: ["Conway's Game of Life. There's a tiny version below, so have a go."],
    stack: ["TypeScript", "React", "Tailwind"],
    links: [{ label: "Source", href: gh("conway") }],
    field: "sea",
    big: false,
  },
  {
    slug: "book-project-cs",
    name: "Books project",
    kind: "School group project",
    line: "Our group project for Computer Science.",
    body: ["A books app we made as a group, with a Python backend and a TypeScript frontend."],
    stack: ["Python", "TypeScript"],
    links: [
      { label: "Backend", href: gh("book-project-cs") },
      { label: "Frontend", href: gh("frontend") },
    ],
    field: "blush",
    big: false,
  },
];
