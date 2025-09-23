export default function (eleventyConfig) {
	// Output directory: _site
  eleventyConfig
		.addPassthroughCopy({ "scripts": "apps/scripts" })
		.addPassthroughCopy({"bundle.css": "apps/bundle.css"})
		.addPassthroughCopy({"node_modules/three/build/three.module.js": "vendor/three/three.module.js"})
		.addPassthroughCopy({"node_modules/three/examples/jsm": "vendor/three/jsm"})
	;
};
