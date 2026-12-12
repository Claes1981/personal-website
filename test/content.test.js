import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readPage, readJson } from "./helpers.js";

const site = readJson("_data/site.json");
const home = readPage("index.html");
const resume = readPage("resume/index.html");

describe("content — index", () => {
  it("displays site title in h1", () => {
    assert.match(home, new RegExp(`<h1>${site.title}</h1>`));
  });

  it("displays site description as tagline", () => {
    assert.match(home, new RegExp(`class="tagline">${site.description}`));
  });

  it("has Professional section with Resume link", () => {
    assert.match(home, /<h2>Professional<\/h2>/);
    assert.match(home, /<a href="\/resume\/">Resume<\/a>/);
  });

  it("has Personal section", () => {
    assert.match(home, /<h2>Personal<\/h2>/);
  });

  it("shows the coming-soon placeholder for Personal", () => {
    assert.match(home, /Coming soon/);
  });

  it("includes social links partial output", () => {
    assert.ok(home.includes(site.social.github));
    assert.ok(home.includes(site.social.linkedin));
    assert.ok(home.includes(`mailto:${site.social.email}`));
  });

  it("page title in <title> tag", () => {
    assert.match(home, new RegExp(`<title>Home - ${site.title}</title>`));
  });
});

describe("content — resume", () => {
  it("displays site title in h1", () => {
    assert.match(resume, new RegExp(`<h1>${site.title}</h1>`));
  });

  it("shows the LIA tagline with dates", () => {
    assert.match(resume, /Available for LIA/);
    assert.match(resume, /January 25 to June 11, 2027/);
  });

  it("has all major sections", () => {
    assert.match(resume, /<h2>Summary<\/h2>/);
    assert.match(resume, /<h2>Education<\/h2>/);
    assert.match(resume, /<h2>Work Experience<\/h2>/);
    assert.match(resume, /<h2>Projects<\/h2>/);
    assert.match(resume, /<h2>Skills/);
    assert.match(resume, /<h2>Languages<\/h2>/);
    assert.match(resume, /<h2>Interests<\/h2>/);
  });

  it("lists Yrkeshögskolan Campus Mölndal / Yrgo with program dates", () => {
    assert.match(resume, /Yrkeshögskolan Campus Mölndal \/ Yrgo/);
    assert.match(resume, /August 2025 – June 2027/);
  });

  it("links the Cloud Developer program page at molndal.se", () => {
    assert.match(
      resume,
      /molndal\.se\/campus-molndal\/utbildningar\/yrkeshogskola\/it-utbildningar\/cloud-developer\.html/
    );
  });

  it("lists Chalmers BSc program with honest completion status and years", () => {
    assert.match(resume, /BSc program/);
    assert.match(resume, /148\.5 of 180 ECTS completed \(no degree awarded\)/);
    assert.match(resume, /2009 – 2013/);
  });

  it("lists work experience at Connect Bus and Learnia Bemanning", () => {
    assert.match(resume, /Connect Bus/);
    assert.match(resume, /Learnia Bemanning/);
  });

  it("lists the chess IT Technician role with the verified start year", () => {
    assert.match(resume, /IT Technician — Chess Tournaments/);
    assert.match(resume, /2010 – present/);
  });

  it("lists the six Selected Work tournament links", () => {
    const links = [
      "youtube.com/playlist?list=PLBL8_dGimOuo-G9cuRs0DkVZ1ymDR2hnH",
      "youtube.com/playlist?list=PLNbcYATFyjkk",
      "lichess.org/broadcast/tepe-sigeman-co-chess-tournament-2026/1X75mYa7",
      "ssmanhem.se/broadcast/wccom/26/",
      "ssmanhem.se/broadcast/damallsv/26/",
      "ssmanhem.se/partisandning-over-internet/",
    ];
    for (const link of links) {
      assert.ok(resume.includes(link), `missing Selected Work link: ${link}`);
    }
  });

  it("lists all five projects including UrlShortener with link", () => {
    assert.match(resume, /UrlShortener/);
    assert.match(resume, /github\.com\/Claes1981\/UrlShortener/);
    assert.match(resume, /CloudSoft/);
    assert.match(resume, /TodoApi/);
    assert.match(resume, /Broadcast Board Tracker/);
    assert.match(resume, /SS Manhem Broadcast Pages/);
  });

  it("lists all six skill categories", () => {
    const categories = [
      "Languages",
      "Frameworks &amp; Technologies",
      "Cloud &amp; Infrastructure",
      "Databases",
      "Testing &amp; Quality",
      "Tools &amp; Methods",
    ];
    for (const cat of categories) {
      assert.ok(resume.includes(`<h3>${cat}</h3>`), `missing skill category: ${cat}`);
    }
  });

  it("does not mention TypeScript or JavaScript", () => {
    assert.ok(!resume.includes("TypeScript"));
    assert.ok(!resume.includes("JavaScript"));
  });

  it("keeps the 2026-12 fact-check corrections", () => {
    const mustContain = ["Technical specialist", "Eleventy", "Cosmos DB", "AKS", "since 2011"];
    for (const str of mustContain) {
      assert.ok(resume.includes(str), `missing fact-checked string: ${str}`);
    }
    const mustNotContain = ["Technical lead", "Bash/jq", "VM hosting", "power electronics"];
    for (const str of mustNotContain) {
      assert.ok(!resume.includes(str), `regressed string present: ${str}`);
    }
  });

  it("contains all required strings from the 2026-11-26 brief DoD", () => {
    const required = [
      "Cloud Developer — C#/.NET & Azure",
      "Available for LIA",
      "January 25 to June 11, 2027",
      "Yrkeshögskolan Campus Mölndal / Yrgo",
      "BSc program",
      "148.5 of 180 ECTS completed (no degree awarded)",
      "Connect Bus",
      "Learnia Bemanning",
      "ssmanhem.se/broadcast/wccom/26",
      "Python",
      "2007 – 2025",
      "2002 – 2006",
    ];
    for (const str of required) {
      assert.ok(resume.includes(str), `missing required string: ${str}`);
    }
  });

  it("contains none of the forbidden strings from the 2026-11-26 brief", () => {
    const forbidden = [
      "TypeScript",
      "JavaScript",
      "contribute to open",
      "assignment-tdd-grupp2",
      "inlamningsuppgift2",
      "inlamningsuppgift_1",
      "not implemented",
      "Seeking LIA",
      "Cloud Developer Student",
    ];
    for (const str of forbidden) {
      assert.ok(!resume.includes(str), `forbidden string present: ${str}`);
    }
  });

  it("lists Swedish native, English B2 and German A1", () => {
    assert.match(resume, /Swedish: \(native\)/);
    assert.match(resume, /English: B2 \(independent\)/);
    assert.match(resume, /A1 \(basic\)/);
  });

  it("includes social links partial output", () => {
    assert.ok(resume.includes(site.social.github));
    assert.ok(resume.includes(site.social.linkedin));
    assert.ok(resume.includes(`mailto:${site.social.email}`));
  });

  it("has link back to home page", () => {
    assert.match(resume, /<a href="\/">Home<\/a>/);
  });

  it("page title in <title> tag", () => {
    assert.match(resume, new RegExp(`<title>Resume - ${site.title}</title>`));
  });
});

describe("content — social links consistency", () => {
  it("GitHub URL matches site.json", () => {
    assert.ok(home.includes(site.social.github));
    assert.ok(resume.includes(site.social.github));
  });

  it("LinkedIn URL matches site.json", () => {
    assert.ok(home.includes(site.social.linkedin));
    assert.ok(resume.includes(site.social.linkedin));
  });

  it("Email matches site.json", () => {
    assert.ok(home.includes(`mailto:${site.social.email}`));
    assert.ok(resume.includes(`mailto:${site.social.email}`));
  });
});

describe("content — both pages", () => {
  it("footer shows the current year from global data", () => {
    const year = String(new Date().getFullYear());
    assert.match(home, new RegExp(`&copy; ${year} `));
    assert.match(resume, new RegExp(`&copy; ${year} `));
  });
});
