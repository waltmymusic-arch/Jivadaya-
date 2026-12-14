const fs = require('fs');
const filePath = 'public/trevor-books/trevor-nine.vercel.app/chunk-022tjzda.js';
let s = fs.readFileSync(filePath, 'utf8');

const target = `syncScroll(scrollProgress, screenOffsetY) {
        if (!this.renderPlane || !this.renderPlane.mesh || !this.renderPlane.mesh.material || !this.renderPlane.mesh.material.uniforms) return;
        this.isRendering = !0;
        this.renderPlane.mesh.visible = !0;
        const u = this.renderPlane.mesh.material.uniforms;
        const w = this.gl.sizes.width;
        const h = w / 2.9255;
        u.uScale.value.set(w, h);
        u.uAspect.value = 2.9255;
        u.uResolution.value.set(w, this.gl.sizes.height);
        if (typeof screenOffsetY === 'number') {
            u.uPosition.value.y = screenOffsetY;
            u.uPosition.value.x = 0;
        }
        if (typeof scrollProgress === 'number') {
            const p = Math.max(0, Math.min(1.0, scrollProgress));
            const eased = p * p * (3 - 2 * p);
            u.uTearStrength.value = eased * 1.15;
        }
    }`;

const replacement = `syncScroll(scrollProgress, screenOffsetY) {
        if (!this.renderPlane || !this.renderPlane.mesh || !this.renderPlane.mesh.material || !this.renderPlane.mesh.material.uniforms) return;
        this.isRendering = !0;
        const u = this.renderPlane.mesh.material.uniforms;
        const w = this.gl.sizes.width;
        const H = this.gl.sizes.height;
        const meshH = H * 1.05;
        u.uScale.value.set(w, meshH);
        u.uAspect.value = w / meshH;
        u.uResolution.value.set(w, H);
        u.uPosition.value.set(0, 0);
        if (typeof scrollProgress === 'number') {
            const p = Math.max(0, Math.min(1.0, scrollProgress));
            const eased = Math.pow(p, 3.0);
            u.uTearStrength.value = eased * 1.15;
            this.renderPlane.mesh.visible = (eased < 1.02);
        } else {
            this.renderPlane.mesh.visible = !0;
        }
    }`;

if (s.includes(target)) {
    s = s.replace(target, replacement);
    fs.writeFileSync(filePath, s, 'utf8');
    console.log('Successfully updated syncScroll in chunk-022tjzda.js');
} else {
    console.error('Target not found in chunk-022tjzda.js');
}
