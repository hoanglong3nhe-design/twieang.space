export default function handler(req, res) {
  const { slug = "anh93" } = req.query;

  // Video thử nghiệm
  const videos = {
    anh93: "https://cdn.sliicedrive.space/DGZKoslp1.mp4"
  };

  const video =
    videos[slug] ||
    "https://cdn.sliicedrive.space/DGZKoslp1.mp4";

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=60");

  res.status(200).send(`
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport"
      content="width=device-width,initial-scale=1">

<style>
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  background: #000;
  overflow: hidden;
}

video {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
</head>

<body>

<video
  autoplay
  muted
  controls
  playsinline
  preload="auto"
>
  <source src="${video}" type="video/mp4">
</video>

</body>
</html>
  `);
}
