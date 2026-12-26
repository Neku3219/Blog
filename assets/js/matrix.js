// original src : https://codepen.io/gnsp/pen/vYBQZJm
(function () {
    const canvas = document.createElement('canvas');
    canvas.id = 'matrix-bg';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');

    let ypos = [];

    // 캔버스를 화면 크기에 맞춘다
    function resize() {
        // canvas.width = window.innerWidth;
        // canvas.height = window.innerHeight;
        canvas.width = window.screen.width * 1.35;
        canvas.height = window.screen.height * 1.35;
        //--------------------
        const cols = Math.floor(canvas.width / 20) + 1;
        ypos = Array.from({ length: cols }, (_, i) => ypos[i] || 0);
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    function matrix() {
        // 반투명 검정으로 덮어 잔상을 만든다
        ctx.fillStyle = '#0001';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#0f0';
        ctx.font = '10pt monospace';

        ypos.forEach((y, i) => {
            const text = String.fromCharCode(33 + Math.random() * 94);
            ctx.fillText(text, i * 20, y);
            // 화면을 벗어난 줄은 무작위 시점에 맨 위에서 다시 시작
            ypos[i] = y > canvas.height && Math.random() > 0.975 ? 0 : y + 20;
        });
    }

    //window.addEventListener('resize', resize);
    //resize();
    resize();
    // '동작 줄이기'를 켠 사용자에게는 검은 배경만 보여준다
    //if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {setInterval(matrix, 50);}
    setInterval(matrix, 50);
})();
