const fs = require('fs');
const filePath = 'public/trevor-books/trevor-nine.vercel.app/chunk-022tjzda.js';
let s = fs.readFileSync(filePath, 'utf8');

// 1. Change isFollowingDom to false in add()
const oldAdd = `if (Q.dataset.glScene === "paper-tear") {
                const tearInst = new iU({
                    dom: Q,
                    isFollowingDom: !0
                });
                this.scenes[\`paper-tear:\${crypto.randomUUID()}\`] = tearInst;
                window.paperTearScene = tearInst;
                tearInst.isRendering = !0;
            }`;

const newAdd = `if (Q.dataset.glScene === "paper-tear") {
                const tearInst = new iU({
                    dom: Q,
                    isFollowingDom: !1
                });
                this.scenes[\`paper-tear:\${crypto.randomUUID()}\`] = tearInst;
                window.paperTearScene = tearInst;
                tearInst.isRendering = !0;
                if (typeof window._lastTearProgress === 'number') {
                    tearInst.setProgress(window._lastTearProgress);
                } else {
                    tearInst.setProgress(0);
                }
            }`;

if (s.includes(oldAdd)) {
    s = s.replace(oldAdd, newAdd);
    console.log('1. Updated add() with isFollowingDom: false');
} else {
    console.log('1. Target in add() not matched, checking variation...');
}

// 2. Update setProgress in class iU
const oldSetProgress = `setProgress(A) {
        this.isRendering = !0;
        const progress = Math.max(0, Math.min(1.25, A * 1.15));
        if (this.renderPlane && this.renderPlane.mesh && this.renderPlane.mesh.material && this.renderPlane.mesh.material.uniforms) {
            this.renderPlane.mesh.material.uniforms.uTearStrength.value = progress;
            const h = Math.max(this.gl.sizes.height, this.bounds.height || this.gl.sizes.height);
            if (this.renderPlane.mesh.material.uniforms.uPosition) {
                this.renderPlane.mesh.material.uniforms.uPosition.value.y = (1 - A * 2) * (h * 0.5);
            }
            this.renderPlane.mesh.visible = progress < 1.05;
        }
    }`;

const newSetProgress = `setProgress(A) {
        this.isRendering = !0;
        const progress = Math.max(0, Math.min(1.25, A * 1.15));
        if (this.renderPlane && this.renderPlane.mesh && this.renderPlane.mesh.material && this.renderPlane.mesh.material.uniforms) {
            this.renderPlane.mesh.material.uniforms.uTearStrength.value = progress;
            this.renderPlane.mesh.visible = progress < 1.02;
        }
    }`;

if (s.includes(oldSetProgress)) {
    s = s.replace(oldSetProgress, newSetProgress);
    console.log('2. Updated setProgress() in class iU');
} else {
    console.log('2. Target in setProgress() not matched');
}

// 3. Make sure setIsRendering only binds if isFollowingDom is true
const oldConstructorEnd = `this.renderPlane.mesh.renderOrder = 1, this.gsapResources = [], this.disposableFunctions = {}, this.setIsRendering(), this.params ?.isFollowingDom) this.setScroll();`;
const newConstructorEnd = `this.renderPlane.mesh.renderOrder = 1, this.gsapResources = [], this.disposableFunctions = {}, this.params?.isFollowingDom ? (this.setIsRendering(), this.setScroll()) : (this.isRendering = !0, this.renderPlane.mesh.visible = !0);`;

if (s.includes(oldConstructorEnd)) {
    s = s.replace(oldConstructorEnd, newConstructorEnd);
    console.log('3. Updated constructor end in class iU');
} else {
    console.log('3. Target in constructor end not matched');
}

fs.writeFileSync(filePath, s, 'utf8');
console.log('chunk-022tjzda.js successfully saved!');
