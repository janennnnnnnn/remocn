export const addShotBreakdownsLink = (html) =>
  html.replace(
    '<body><div id="root"></div>',
    '<body><div style="padding:8px 20px;background:#eef4ff;color:#17375b;font:14px/1.45 system-ui,sans-serif"><a style="color:inherit;text-decoration:underline" href="/remocn/motion-library/pax-shot-breakdowns/">PAX 产品影片分镜拆解 · Solution / Problem</a></div><div id="root"></div>',
  );
