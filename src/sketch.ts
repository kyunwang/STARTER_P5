import p5 from "p5";
import * as brush from 'p5.brush';

const getAspectRatio = (): 'landscape' | 'portrait' => window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';

const getSizing = () => {
	const isLandscape = getAspectRatio() === 'landscape';
	const canvasScale = 0.8;
	const canvasSizing = (isLandscape ? window.innerHeight : window.innerWidth) * canvasScale;
	return { isLandscape, canvasSizing };
};

const baseSketch = (p: p5) => {
	const { canvasSizing, isLandscape } = getSizing();

	const cols = 10;
	const rows = 10;
	const cellsTotal = cols * rows;

	brush.instance(p);
	
	p.setup = () => {
		p.pixelDensity(window.devicePixelRatio ?? 1);
		p.createCanvas(canvasSizing, canvasSizing, 'webgl');
		p.background("#fffceb");

		brush.load();

		const gridSizing = isLandscape ? p.width : p.height;
		// const gridSizing = isLandscape ? window.innerWidth : window.innerHeight;
		const gridWidth = gridSizing * 0.8;
		const gridHeight = gridSizing * 0.8;

		const cellWidth = gridWidth / cols;
		const cellHeight = gridHeight / rows;

		const marginX = (p.width - gridWidth) * 0.5;
		const marginY = (p.height - gridHeight) * 0.5;

		// p5.brush requires WebGL making the center (0, 0)
		p.translate(-p.width * 0.5, -p.height * 0.5);

		const width = cellWidth * 0.8;
		const height = cellHeight * 0.8;

		brush.field("waves");

		let palette = ["#7b4800", "#002185", "#003c32", "#fcd300", "#ff2702", "#6b9404"];

		for (let i = 0; i < cellsTotal; i++) {
			brush.stroke(p.random(palette));
			brush.strokeWeight(2);

			const col = i % cols;
			const row = Math.floor(i / cols);

			const x = col * cellWidth;
			const y = row * cellHeight;

			const noise = p.noise(x, y, 0.001);
			const angle = noise * p.PI * 0.2;
			const scale = p.max(0.1, noise * 1.2);
			const strokeWeight = p.max(1, noise * 10);

			p.push();
			brush.push();

			p.translate(x, y);
			p.translate(marginX, marginY);
			p.translate(cellWidth * 0.5, cellHeight * 0.5);

			brush.rotate(angle);

			brush.strokeWeight(strokeWeight);
			brush.rect(0, 0, width, height * scale, p.CENTER);

			p.pop();
			brush.pop();
		}
	};

	p.draw = () => {
	};

	p.windowResized = () => {
		const { canvasSizing } = getSizing();

		p.resizeCanvas(canvasSizing, canvasSizing);
		brush.reDraw()
	};
};

export { baseSketch };
