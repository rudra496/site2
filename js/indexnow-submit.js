/**
 * IndexNow Submission Script for Rudra Sarker Portfolio (site2)
 * Submits all canonical HTTP 200 URLs on rudrasarker.is-a.dev to Bing, Naver, Yandex & Seznam.
 */
const KEY = "rudra496siteindexnow2026key";
const HOST = "rudrasarker.is-a.dev";
const KEY_LOCATION = `https://${HOST}/site2/${KEY}.txt`;

const URLS_TO_SUBMIT = [
  "https://rudrasarker.is-a.dev/",
  "https://rudrasarker.is-a.dev/site2/",
  "https://rudrasarker.is-a.dev/site2/llms.txt",
  "https://rudrasarker.is-a.dev/site2/research.html",
  "https://rudrasarker.is-a.dev/site2/projects.html",
  "https://rudrasarker.is-a.dev/site2/blog.html",
  "https://rudrasarker.is-a.dev/site2/blog/index.html",
  "https://rudrasarker.is-a.dev/site2/achievements.html",
  "https://rudrasarker.is-a.dev/site2/gallery.html",
  "https://rudrasarker.is-a.dev/site2/about.html",
  "https://rudrasarker.is-a.dev/site2/contact.html",
  "https://rudrasarker.is-a.dev/site2/hackathon/index.html",
  "https://rudrasarker.is-a.dev/site2/blog/siif-2026-aquatrap-ai-bronze-medal-seoul-rudra-sarker.html",
  "https://rudrasarker.is-a.dev/site2/blog/3d-science-lab-interactive-stem-education.html",
  "https://rudrasarker.is-a.dev/site2/blog/ai-code-trust-validator-security-tool.html",
  "https://rudrasarker.is-a.dev/site2/blog/codevista-code-analysis-scanner.html",
  "https://rudrasarker.is-a.dev/site2/blog/devroadmaps-free-developer-roadmaps.html",
  "https://rudrasarker.is-a.dev/site2/blog/edgebrain-ai-edge-intelligence-platform.html",
  "https://rudrasarker.is-a.dev/site2/blog/ethnoveterinary-herbal-practices-poultry-journal-of-ethnopharmacology.html",
  "https://rudrasarker.is-a.dev/site2/blog/github-projects-showcase.html",
  "https://rudrasarker.is-a.dev/site2/blog/glm-5-turbo-coding-plan-review-2026.html",
  "https://rudrasarker.is-a.dev/site2/blog/glm-coding-plan-evaluation.html",
  "https://rudrasarker.is-a.dev/site2/blog/hyper-reason-autonomous-test-time-compute-kv-cache.html",
  "https://rudrasarker.is-a.dev/site2/blog/media-coverage-achievements-rudra-sarker.html",
  "https://rudrasarker.is-a.dev/site2/blog/mindwell-mental-health-platform.html",
  "https://rudrasarker.is-a.dev/site2/blog/mindwell-open-source-mental-health-platform-update.html",
  "https://rudrasarker.is-a.dev/site2/blog/nexus-agent-self-evolving-local-ai-framework.html",
  "https://rudrasarker.is-a.dev/site2/blog/nosian-magazine-talks-to-zai-ambassador-rudra-sarker.html",
  "https://rudrasarker.is-a.dev/site2/blog/omnicopter-energy-aware-uav-control.html",
  "https://rudrasarker.is-a.dev/site2/blog/open-science-cern-zenodo-10-flagship-ai-repositories.html",
  "https://rudrasarker.is-a.dev/site2/blog/pid-controllers-robotics-magic.html",
  "https://rudrasarker.is-a.dev/site2/blog/rice360-global-health-tech-design-competition.html",
  "https://rudrasarker.is-a.dev/site2/blog/sciencelab3d-nextjs-interactive-3d-science-experiments.html",
  "https://rudrasarker.is-a.dev/site2/blog/sightlineai-assistive-eyewear-visually-impaired.html",
  "https://rudrasarker.is-a.dev/site2/blog/sign-language-dataset-hub.html",
  "https://rudrasarker.is-a.dev/site2/blog/sign-talk-smart-glove-sign-language-translation.html",
  "https://rudrasarker.is-a.dev/site2/blog/spark-oss-repository-toolkit.html",
  "https://rudrasarker.is-a.dev/site2/blog/stealthhumanizer-free-ai-text-humanizer.html",
  "https://rudrasarker.is-a.dev/site2/blog/stroke-rehabilitation-activity-classification.html",
  "https://rudrasarker.is-a.dev/site2/blog/sust-innovation-hub-pre-seed-funding-sign-talk.html",
  "https://rudrasarker.is-a.dev/site2/blog/termmind-ai-terminal-assistant.html",
  "https://rudrasarker.is-a.dev/site2/blog/the-magic-of-90s-bling-phone-sticker.html",
  "https://rudrasarker.is-a.dev/site2/blog/trafficstudy-network-traffic-education.html",
  "https://rudrasarker.is-a.dev/site2/blog/trafficstudygo-go-traffic-simulation.html",
  "https://rudrasarker.is-a.dev/site2/blog/worldsim-ai-digital-twin-simulation-platform.html",
  "https://rudrasarker.is-a.dev/site2/projects/assistive-smart-eyeglass.html",
  "https://rudrasarker.is-a.dev/site2/projects/dual-axis-solar-tracker.html",
  "https://rudrasarker.is-a.dev/site2/projects/led-matrix-notice-board.html",
  "https://rudrasarker.is-a.dev/site2/projects/line-following-robot.html",
  "https://rudrasarker.is-a.dev/site2/projects/smart-door-security.html",
  "https://rudrasarker.is-a.dev/site2/projects/team-esb4-bacteria-detection.html",
  "https://rudrasarker.is-a.dev/site2/projects/team-signtalk.html",
  "https://rudrasarker.is-a.dev/site2/projects/the-magic-of-90s-bling.html",
  "https://rudrasarker.is-a.dev/site2/projects/wifi-control-car.html"
];

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: URLS_TO_SUBMIT,
};

async function submitToIndexNow() {
  const endpoint = "https://api.indexnow.org/indexnow";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const text = await response.text();
    console.log(`IndexNow (site2) HTTP ${response.status}: ${text || "Accepted"}`);
  } catch (err) {
    console.error("IndexNow submission error:", err);
  }
}

submitToIndexNow();
