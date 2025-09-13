export default function (eleventyConfig) {
	// Output directory: _site
  eleventyConfig.addPassthroughCopy({ "scripts": "apps/scripts" });
	eleventyConfig.addPassthroughCopy( {"bundle.css": "apps/bundle.css"});
};
