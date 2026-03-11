# 1. style 시트 가이드

아래처럼 스타일 정리를 부탁해, 한줄로 쭉 나열하고  property:value는 띄어쓰기 하지 않고 property:value; 처럼 마지막에 ;를 넣어 줄것
.input-group{width:100%;position:relative;border-bottom:2px solid #000;border-radius:none;margin-bottom:1em;box-sizing:border-box;}

두울 이상은 아래와 같이 다음줄에 붙여 쓴다
.input-group{width:100%;position:relative;border-bottom:2px solid #000;border-radius:none;margin-bottom:1em;box-sizing:border-box;}
.input-group.alert{border-color:crimson;}
.input-group.blur{border-color:#888;}


# 2. page 내 form_panel 엘리먼트 

.form_panel 앨리먼트는 입력단만 포함하는 엘리먼트가 될거야 
.form_panel 안에 기존 내용을 넣지 말고 현재 들어있는 내용만 들어갈거야
지금은 개발단계라 확인을 해야 해서 .form_panel이 보이지만 최종적으로는 .form_panel 외부에 버튼을 하나 만들고 .form_panel이 숨겼다 보여 지도록 할거야. 


.form_panel 엘리먼트는 페이지 전체를 덥어서 입력단만 보이는 마치 하나의 페이지처럼 보여야돼. 대신에 layer 팝업 형태가 되겠지.
.form_panel ![입력창 닫기](../images/x.png) 닫기 버튼을 만들어 오른쪽 상단에 붙여줘 position:fixed로 해야 할거야
.form_panel .form_inner 엘리먼트는 실질적으로 모든 콘텐츠를 담아야 해.

.form_panel는 height:100%;width:100%;로 잡혀 있어야 하고. 그 안에 내용물이 늘어나면 스크롤이 생기도록 해야해.

# 3. font 스타일 정의
font-size:14px;(기본);letter-spacing:-0.03em;line-height:1.4em;color:#000;기본으로 넣어 줘야 돼

# 4. btn영역
.btn 엘리먼트는 .form_panel 내에서 보이는 버튼으로 기존의 basic 스타일이 아니라 새로운 스타일로 덮어써야 돼.
width:100%에 유동적으로 너비값이 변해야 하고 box-sizing:border 선언해서 padding값을 받아 줘야돼
text 중앙 정렬, padding:15px, font-size:15px; font-weight:bold; 

# 5. .form_panel 영역 내의 tit_panel영역 정의 하기

## 5-1. tit_panel의 의도
- tit_panel은 상단에 위치하면서 <h2 class="tit_name">이름을 알려주세요</h2> 영역이 입력단이 보여질 때 마다 다른 text가 보여지도록 할 생각이야.
- 미리 해당 h2를 만들어 놓고 숨겨 놨다가 이름 영역이 보여지면 <h2 class="tit_name">이름을 알려주세요</h2> 보여지는 방식으로 
- font-size:18px로 해서 스타일을 만들어 줘



# 6. .bg_agree/.agree_panel 영역 정의 하기

## "동의패널"이라고 하면 .bg_agree/.agree_panel를 뜻한다. 


# 7. #confirmation 버튼을 클릭한 경우


# #confirmation 버튼을 누르면 실제 개발된 페이지에서는 common.js 파일을 읽어 들이고 유효성 검증을 시작하게 돼.

- 1. 유효성 검증에 실패할 경우

- 2. 유효성 검증에 성공할 경우

 * 2-1 동의 여부 확인하는 단계 - 동의를 받는 부분이 3가지 인데 그 부분에 대해서 확인하는 부분


# confirmation 버튼 click시 

## #confirmation 버튼을 누르면 실제 개발된 페이지에서는 common.js 파일을 읽어 들이고 유효성 검증을 됨.
    1. 유효성 검증에 실패할 경우
    : window.alert() 떠서 검증이 실패 했음을 알려줌
    2. 유효성 검증에 성공할 경우

    2-1 동의 여부 확인하는 단계 - 동의를 받는 부분이 3가지 인데 그 부분에 대해서 확인하는 부분
    : 동의 확인 여부에 따라 window.alert()이 뜨는데 그 내용은 아래와 같음
    '개인정보 수집 및 이용·마케팅 정보 수신에 동의하지 않으시면 이벤트 참여가 불가능합니다',
    '개인정보 제3자 제공에 동의하지 않으셔도 할인쿠폰과 GS25 모바일 1천원 상품권은 지급되지만, 경품 추첨대상에서 제외됩니다.'


 # form패널 정의

## 폼패널=form패털은 .form_panel을 이름
