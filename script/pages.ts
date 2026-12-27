import { readFile, writeFile, mkdir } from "node:fs/promises";
import { engineeringProjects, projectPath } from "../client/src/data/projects";

const origin = "https://my-portfolio-eight-jade-1btxuucaik.vercel.app";
const directory = "dist/public";
const escapeHTML = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

// Generate real HTML entry points so links work with social crawlers and without client routing.
export async function writePages() {
  const shell = await readFile(directory + "/index.html", "utf8");
  await mkdir(directory + "/projects", { recursive: true });
  const pages = [
    {
      path: "/",
      title: "Tarun Kumar | Robotics & UAV Development",
      description:
        "Explore Tarun Kumar’s mobile robots, UAV simulations, interactive navigation lab and merged ROS 2 contributions. Available immediately for internships.",
    },
    ...engineeringProjects.map((p) => ({
      path: projectPath(p),
      title: p.title + " | Tarun Kumar",
      description: p.description,
    })),
  ];
  for (const page of pages) {
    const url = origin + page.path;
    const title = escapeHTML(page.title);
    const description = escapeHTML(page.description);
    const tags = [
      '<link rel="canonical" href="' + url + '" />',
      ...Object.entries({
        "og:type": "website",
        "og:title": title,
        "og:url": url,
        "og:description": description,
        "og:image": origin + "/portfolio-preview.jpg",
        "og:image:width": "1200",
        "og:image:height": "630",
        "og:image:alt": "Tarun Kumar, robotics and UAV developer",
        "twitter:card": "summary_large_image",
        "twitter:title": title,
        "twitter:description": description,
        "twitter:image": origin + "/portfolio-preview.jpg",
      }).map(
        ([key, value]) =>
          "<meta " +
          (key.startsWith("og:") ? "property" : "name") +
          '="' +
          key +
          '" content="' +
          value +
          '" />',
      ),
    ];
    const result = shell
      .replace(/<title>.*?<\/title>/, () => "<title>" + title + "</title>")
      .replace(
        /<meta name="description"[^>]*>/,
        () => '<meta name="description" content="' + description + '" />',
      )
      .replace("</head>", () => tags.join("\n    ") + "\n  </head>")
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root"><noscript><main class="wrap"><h1>' +
          title +
          "</h1><p>" +
          description +
          '</p><a href="/">Portfolio</a> · <a href="/resume.pdf">Résumé</a></main></noscript></div>',
      );
    await writeFile(directory + (page.path === "/" ? "/index" : page.path) + ".html", result);
  }
  await writeFile(
    directory + "/404.html",
    shell.replace(
      /<title>.*?<\/title>/,
      '<title>Page not found | Tarun Kumar</title><meta name="robots" content="noindex" />',
    ),
  );
  await writeFile(
    directory + "/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      pages.map((p) => "<url><loc>" + origin + p.path + "</loc></url>").join("\n") +
      "\n</urlset>",
  );
}
