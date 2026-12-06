import { execSync } from "node:child_process"; 
import fs from "node:fs";
import path from "path";
import { createRequire } from "module";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import { DateTime } from "luxon";
import pluginSitemap from "@quasibit/eleventy-plugin-sitemap";
import pluginRss from "@11ty/eleventy-plugin-rss";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import MarkdownIt from "markdown-it";
import { katex } from "@mdit/plugin-katex"; 
import footnote from "markdown-it-footnote";

const md = MarkdownIt({ html: true }).
    use(footnote)
    .use(katex, { output: "mathml" });

const require = createRequire(import.meta.url);
const striptags = require("striptags");
const wordStats = require("@photogabble/eleventy-plugin-word-stats");

md.renderer.rules.footnote_block_open = () => (
    '<hr></hr>\n' +
    '<h2 class="mt-3">Footnotes</h2>\n' +
    '<section class="footnotes">\n' +
    '<ol class="footnotes-list">\n'
);

export default function (eleventyConfig) {

    eleventyConfig.setLibrary("md", md);
    eleventyConfig.addPlugin(syntaxHighlight);
    eleventyConfig.addPlugin(wordStats, {
        output: (stats) => {
            const minutes = Math.max(1, Math.ceil(stats.words / 200));

            return  `<br>${minutes} min read<br>${stats.words} words`;
        }
    });
  eleventyConfig.addFilter("striptags", striptags);
  eleventyConfig.addFilter("firstLine", content => {
    if (!content) return "";
    return content.split("\n")[0];
    });

    eleventyConfig.addFilter("lastModified", (inputPath) => {
      if (!inputPath) return null;

      try {
        // Prefer the real last Git commit that touched this file
        const dateStr = execSync(
          `git log -1 --pretty=format:%ci -- "${inputPath}"`,
          { encoding: "utf8" }
        ).trim();

        if (dateStr) {
          return new Date(dateStr);
        }
      } catch (err) {
        // Fall through to filesystem if Git fails
      }

      // Fallback for brand-new untracked files
      try {
        return fs.statSync(inputPath).mtime;
      } catch {
        return null;
      }
    });

      eleventyConfig.addGlobalData("eleventyComputed", {
        lastModified: (data) => {
          const inputPath = data.page?.inputPath;
          if (!inputPath) return null;
          try {
            return fs.statSync(inputPath).mtime;
          } catch {
            return null;
          }
        },
      });

  eleventyConfig.addPlugin(pluginRss);
  eleventyConfig.addPlugin(pluginSitemap, {
    sitemap: {
      hostname: "https://makc.co",
    },
  });
    // Essays Collection
    eleventyConfig.addCollection("essays", (collectionApi) => {
    return collectionApi.getFilteredByGlob("essays/*.md");
    });

    // Documentation Collection
    eleventyConfig.addCollection("docs", (collectionApi) => {
    return collectionApi.getFilteredByGlob("docs/*.md");
    });

    // Downloads Collection
    eleventyConfig.addCollection("downloads", collection => {
        const downloads = collection.getFilteredByTag("downloads");

        return downloads.sort((a, b) => {
            const priorityA = a.data.priority ?? 5;
            const priorityB = b.data.priority ?? 5;

            if (priorityA !== priorityB) {
                return priorityA - priorityB;
            }

            return Math.random() - 0.5;
        });
    });

  // Plugins & passthrough
  eleventyConfig.addPlugin(eleventyImageTransformPlugin);
  eleventyConfig.addPassthroughCopy("_style");
  eleventyConfig.addPassthroughCopy("_fonts");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("_redirects");
  eleventyConfig.addPassthroughCopy("_data/quotes.json");
  eleventyConfig.addPassthroughCopy("netlify.toml");
  eleventyConfig.addPassthroughCopy("downloads");

  // Filters
    eleventyConfig.addFilter("readableDate", (date) => {
      if (!date) return "";

      // Handle both JS Date objects and ISO strings
      const dt = date instanceof Date
        ? DateTime.fromJSDate(date, { zone: "utc" })
        : DateTime.fromISO(date, { zone: "utc" });

      if (!dt.isValid) return "";

      const day = dt.day;

      const getOrdinal = (n) => {
        const s = ["th", "st", "nd", "rd"];
        const v = n % 100;
        return n + (s[(v - 20) % 10] || s[v] || s[0]);
      };

      return `${getOrdinal(day)} of ${dt.toFormat("MMMM yyyy")}`;
    });

  return {
    dir: {
      input: ".",
      output: "_site",
    }
  };
}
