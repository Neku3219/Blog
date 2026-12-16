// ============================================================
// matrix.js 해설판 (공부용 복사본)
//
// - 코드는 matrix.js와 같고, 주석만 자세히 달았다.
// - 사이트는 이 파일을 쓰지 않는다. head.html이 불러오는 것은 matrix.js다.
//
// 전체 흐름
//   1. 캔버스(그림판)를 만들어 페이지에 넣는다.
//   2. resize : 캔버스 크기를 맞추고 세로줄을 준비하는 함수
//   3. matrix : 글자를 한 번 그리는 함수
//   4. matrix를 0.05초마다 반복해서 움직이는 것처럼 보이게 한다.
// ============================================================

// original src : https://codepen.io/gnsp/pen/vYBQZJm

// 만들자마자 한 번 실행되는 함수. 맨 아래의 })(); 와 한 쌍이다.
// 안에서 만든 변수가 바깥으로 나가지 않아서 다른 JS 파일과 이름이 겹쳐도 괜찮다.
(function () {

    // ---------- 1. 캔버스 준비 ----------

    // <canvas> 태그를 새로 만든다. 아직 화면에는 없다.
    const canvas = document.createElement('canvas');

    // id를 붙인다. matrix.css의 #matrix-bg 스타일(화면 고정, 글 뒤에 배치)이 적용된다.
    canvas.id = 'matrix-bg';

    // 화면을 읽어 주는 프로그램에게 "장식이니 무시해도 된다"고 알린다.
    canvas.setAttribute('aria-hidden', 'true');

    // <body>의 맨 앞에 넣는다. 이제 페이지에 캔버스가 생긴다.
    document.body.prepend(canvas);

    // 그림 도구를 꺼낸다. 캔버스가 종이라면 ctx는 붓이다.
    // 색을 정하거나 글자를 그리는 일은 모두 ctx로 한다.
    const ctx = canvas.getContext('2d');

    // 세로줄마다 "지금 어느 높이까지 내려왔는지"를 기억하는 배열.
    // 예: [0, 40, 120] → 첫째 줄은 0px, 둘째 줄은 40px, 셋째 줄은 120px
    // 아직 비어 있고, resize가 실행되어야 채워진다.
    // resize에서 새 배열로 바꾸기 때문에 const가 아니라 let을 쓴다.
    let ypos = [];


    // ---------- 2. 크기 맞추기 ----------
    // 여기서는 함수를 만들기만 한다. 실행은 아래의 resize(); 가 한다.

    // 캔버스를 화면 크기에 맞춘다
    function resize() {
        // 캔버스 크기를 브라우저 창 안쪽 크기로 정한다.
        // width나 height에 값을 넣으면 그려 둔 그림이 모두 지워진다.
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // 세로줄 개수를 구한다. 줄 간격은 20px이다.
        // Math.floor는 소수점을 버린다. 오른쪽 끝이 비지 않게 1개를 더한다.
        // 예: 1920 / 20 + 1 = 97줄
        const cols = Math.floor(canvas.width / 20) + 1;

        // 세로줄 개수만큼 배열을 새로 만든다.
        //   { length: cols }  → cols개짜리 배열을 만들라는 뜻
        //   (_, i)            → i는 몇 번째 줄인지, _는 쓰지 않는 값이라는 표시
        //   ypos[i] || 0      → 원래 높이가 있으면 그대로 쓰고, 없으면 0
        //
        // for문으로 풀어 쓰면 다음과 같다.
        //   const newYpos = [];
        //   for (let i = 0; i < cols; i++) {
        //       if (ypos[i]) {
        //           newYpos.push(ypos[i]);
        //       } else {
        //           newYpos.push(0);
        //       }
        //   }
        //   ypos = newYpos;
        ypos = Array.from({ length: cols }, (_, i) => ypos[i] || 0);

        // 칠할 색을 검정으로 정한다.
        ctx.fillStyle = '#000';

        // 사각형을 칠한다. fillRect(시작 x, 시작 y, 너비, 높이)
        // 왼쪽 위(0, 0)부터 캔버스 전체를 칠한다.
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }


    // ---------- 3. 한 장면 그리기 ----------
    // 한 번 실행하면 세로줄마다 글자를 하나씩 그린다.

    function matrix() {
        // 반투명 검정으로 덮어 잔상을 만든다
        // '#0001'은 빨강 0, 초록 0, 파랑 0, 불투명도 1(0~f 중)로, 약 7%만 진한 검정이다.
        // 매번 얇게 덮으므로 오래된 글자일수록 여러 번 덮여 어두워진다.
        ctx.fillStyle = '#0001';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // 글자 색은 초록, 글꼴은 글자 폭이 일정한 monospace로 정한다.
        ctx.fillStyle = '#0f0';
        ctx.font = '10pt monospace';

        // 모든 세로줄을 하나씩 꺼내 반복한다.
        //   y → 그 줄이 지금 내려와 있는 높이
        //   i → 몇 번째 줄인지 (0부터 시작)
        ypos.forEach((y, i) => {
            // 무작위 글자를 하나 고른다.
            // Math.random()은 0 이상 1 미만의 무작위 수다.
            // 33 + (0~93) = 33~126번. '!'부터 '~'까지 눈에 보이는 글자들이다.
            // String.fromCharCode는 번호를 글자로 바꾼다. 예: 65 → 'A'
            const text = String.fromCharCode(33 + Math.random() * 94);

            // 글자를 그린다. fillText(글자, x 위치, y 위치)
            // 줄 간격이 20px이므로 x 위치는 i * 20이다.
            ctx.fillText(text, i * 20, y);

            // 화면을 벗어난 줄은 무작위 시점에 맨 위에서 다시 시작
            // "조건 ? 참일 때 값 : 거짓일 때 값" 형태의 짧은 if문이다.
            // Math.random() > 0.975는 2.5% 확률로 참이 된다.
            // 이 확률 덕분에 줄마다 돌아가는 때가 달라진다.
            //
            // if문으로 풀어 쓰면 다음과 같다.
            //   if (y > canvas.height && Math.random() > 0.975) {
            //       ypos[i] = 0;        // 맨 위로 돌아간다
            //   } else {
            //       ypos[i] = y + 20;   // 20px 아래로 내려간다
            //   }
            ypos[i] = y > canvas.height && Math.random() > 0.975 ? 0 : y + 20;
        });
    }


    // ---------- 4. 실행 ----------

    // 창 크기가 바뀔 때마다 resize 함수를 실행하도록 등록한다.
    //   'resize' (따옴표 있음) → 브라우저가 정해 둔 이벤트 이름
    //   resize   (따옴표 없음) → 위에서 만든 함수
    // 괄호를 붙이지 않아야 지금 실행하지 않고 함수 자체를 넘긴다.
    // 실행될 때마다 그림이 지워지지만, ypos의 높이는 유지되어 이어서 내려온다.
    window.addEventListener('resize', resize);

    // 페이지를 열었을 때 resize를 직접 한 번 실행한다.
    // 윗줄은 등록만 하므로, 처음 크기를 맞추고 ypos를 채우려면 이 줄이 필요하다.
    // 이 줄이 없으면 창 크기를 바꾸기 전까지 ypos가 비어 있어 글자가 나오지 않는다.
    resize();

    // '동작 줄이기'를 켠 사용자에게는 검은 배경만 보여준다
    // matchMedia는 CSS의 @media 조건을 JS에서 확인하는 명령이다.
    // .matches는 조건에 맞으면 true이고, 앞의 !가 결과를 반대로 뒤집는다.
    // 즉 "동작 줄이기를 켜지 않았다면"이라는 뜻이다. 페이지를 열 때 한 번만 확인한다.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // matrix를 50밀리초(0.05초)마다 반복한다. 1초에 약 20번이다.
        // 괄호 없이 matrix라고 써야 함수 자체를 넘긴다.
        setInterval(matrix, 50);
    }

// 맨 위의 (function () { 를 닫고, 마지막 ()로 바로 실행한다.
})();
