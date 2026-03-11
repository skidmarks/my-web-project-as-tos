document.write('<script src="/js/common/basic/moneyutil.js"></script>');

$(document).ready(function(){
	_vldtfunc();
});


/**
 * 키 입력 validate 처리
 * 해당 기능의 class명을 넣어주면 됨.
 * class="vldt_num"
 */
function _vldtfunc(){
	/**
	 * 숫자 3자리 단위마다 콤마 찍기
	 * 사용방법 input tag에 vldt_comma 추가
	 * <input type="text" vldt_comma>
	 */
	$("input:text[vldt_comma]").on("keyup", function() {
		$(this).val($(this).val().toString().replace(/[^0-9]/g,"").replace(/\B(?=(\d{3})+(?!\d))/g, ","));
	});
	
	/**
	 * 숫자만 입력 
	 * 사용방법 input tag에 vldt_num 추가
	 * <input type="text" vldt_num>
	 */
	$("input:text[vldt_num]").on("keyup", function() {
		$(this).val($(this).val().replace(/[^0-9]/g,""));
	});
	
	
	/**
	 * 한글만 입력(띄어쓰기 안됨) 
	 * 사용방법 input tag에 vldt_kor 추가
	 * <input type="text" vldt_kor>
	 */
	$("input:text[vldt_kor]").on("keyup", function() {
		$(this).val($(this).val().replace(/[^ㄱ-ㅎ|가-힣]/g,""));
	});

	/**
	 * 핸드폰번호 - 자동 생성
	 * 사용방법 input tag에 vldt_hyphen 추가
	 * <input type="text" vldt_hyphen>
	 */
	$("input:text[vldt_hyphen]").on("keyup", function() {
		$(this).val( $(this).val().replace(/[^0-9]/g, "").replace(/(^02|^0505|^1[0-9]{3}|^0[0-9]{2})([0-9]+)?([0-9]{4})$/,"$1-$2-$3").replace("--", "-") ); 
	});

	
};


/*input name으로 체크*/
function inputNameCheck(name, alertText) {
	var flag = true;
	var $input = $('input[name="' + name + '"]'); 
	var inputValue = $.trim($input.val());
	
	if(inputValue == null || inputValue == "") {
		c_alert(alertText, C_FAIL);	
		$input.focus();
		flag = false;
	}
	return flag;
}

/*input id로 체크*/
function inputTextIdCheck(id, alertText) {
	var flag = true;
	var $input = $('#' + id);
	var inputValue = $.trim($input.val());
	if(inputValue == null || inputValue == "") {
		c_alert(alertText, C_FAIL);
		$input.focus();
		flag = false;
	}
	return flag;
}



/*체크박스 name으로 체크*/
function inputCheckboxNameCheck(name, alertText) {
	var flag = true;
	$input = $('input:checkbox[name="' + name + '"]');
	if(!$input.is(":checked")) {
		c_alert(alertText, C_FAIL);
		$input.focus();
		flag = false;
	}
	return flag;
}

/*체크박스 id로 체크 */
function inputCheckboxIdCheck(id, alertText) {
	var flag = true;
	$input = $('#' + id);
	if(!$input.is(":checked")) {
		c_alert(alertText, C_FAIL);
		$input.focus();
		flag = false;
	}
	return flag;
}



/*라디오 버튼 name로 체크*/
function inputRadioNameCheck(name, alertText) {
	var flag = true;
	$input = $('input:radio[name="' + name + '"]');
	if(!$input.is(":checked")) {
		c_alert(alertText, C_FAIL);
		$input.focus();
		flag = false;
	}
	return flag;
}

/*파일 input name로 체크*/
function inputFileNameCheck(name, alertText) {
	var flag = true;
	var $input = $('input:file[name="' + name + '"]');
	var inputValue = $.trim($input.val());
	if(inputValue == null || inputValue == "") {
		c_alert(alertText, C_FAIL);
		$input.focus();
		flag = false;
	}
	return flag;
}

/*testarea name로 체크*/
function textareaNameCheck(name, alertText) {
	var flag = true;
	var $input = $('textarea[name="' + name + '"]');
	var inputValue = $.trim($input.val());
	if(inputValue == null || inputValue == "") {
		c_alert(alertText, C_FAIL);
		$input.focus();
		flag = false;
	}
	return flag;
}

/*비밀번호 name로 체크*/
function inputPasswordNameCheck(name, alertText) {
	var flag = true;
	var $input = $('input:password[name="' + name + '"]');
	var inputValue = $.trim($input.val());
	if(inputValue == null || inputValue == "") {
		c_alert(alertText, C_FAIL);
		$input.focus();
		flag = false;
	}
	return flag;
}

/*selectbox name로 체크*/
function selectNameCheck(name, alertText) {
	var flag = true;
	var $input = $('select[name="' + name + '"]');
	var inputValue = $input.val();
	if(inputValue == null || inputValue == "") {
		c_alert(alertText, C_FAIL);
		$input.focus();
		flag = false;
	}
	return flag;
}

/*hidden name로 체크*/
function inputHiddenNameCheck(name, alertText) {
	var flag = true;
	var $input = $('input:hidden[name="' + name + '"]');
	var inputValue = $input.val();
	if(inputValue == null || inputValue == "") {
		c_alert(alertText, C_FAIL);
		$input.focus();
		flag = false;
	}
	return flag;
}

/*객체 빈값 체크*/
function isEmpty(obj) {
    if (obj == null) return true;
    if (obj.length > 0)    return false;
    if (obj.length === 0)  return true;
    if (typeof obj !== "object") return true;

    // toString and valueOf enumeration bugs in IE < 9
    for (var key in obj) {
        if (hasOwnProperty.call(obj, key)) return false;
    }

    return true;
}

//파일 확장자 체크
function imgExpChk(str){
	var regx = "\.(bmp|gif|jpg|jpeg|png)$";
	return (new RegExp(regx, "i")).test(str);
}


//아이디 체크
//영소문자, 숫자, 6~12자리
function vldtId(str){
	var pattern = /[a-z][a-z\d]{5,11}$/;
	return pattern.test(str);
}

//이메일 유효성 체크
function vldtEmail(str){
	/*var pattern = /[0-9a-zA-Z][_0-9a-zA-Z-]*@[_0-9a-zA-Z-]+(\.[_0-9a-zA-Z-]+){1,2}$/;*/
	var pattern = /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
	return pattern.test(str);
}

//전화번호 유효성 체크
function vldtTelNo(str){
	var pattern = /^\d{2,3}-\d{3,4}-\d{4}$/;
	return pattern.test(str);
}

//숫자체크
function vldtNum(str){
	var pattern = /^([0-9]+)$/;
	return pattern.test(str);
}

function vldtComma(str) {
	return str.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

//숫자체크(-:대쉬포함)
function vldtDashNum(str){
	var pattern = /^([0-9-]+)$/;
	return pattern.test(str);
}

//휴대전화 번호 유효성 체크
function vldtHpNo(str){
	var pattern = /^01(?:0|1|[6-9])-(?:\d{3}|\d{4})-\d{4}$/;
	return pattern.test(str);
}

//한글,영문 체크
function vldthanEng(str){
	var pattern = /([^가-힣\x20^a-z^A-Z])/i;
	return pattern.test(str);
}

//숫자, 영문, 특수 문자 조합 여부 체크
function rtnEngnummarkMixChk(str){
	var chk_num = str.search(/[0-9]/g);
	var chk_eng = str.search(/[a-z]/ig);
	var chk_mark = str.search(/[-_=+\|()*&^%$#@!~`?></;,.:\'\"]/g);
		
	if(chk_num < 0 || chk_eng < 0 || chk_mark < 0 ){
		return false;
	}
	return true;
}

function InpuOnlyNumber(obj) {
    $(obj).keydown(function(){
         $(this).val($(this).val().replace(/[^0-9]/g,""));
    }); 
}

function noSpaceForm(obj) { // 공백사용못하게
	var str_space = /\s/; // 공백체크
	if (str_space.exec(obj.value)) { //공백 체크
		obj.focus();
		obj.value = obj.value.replace(' ', ''); // 공백제거
		return;
	}
}

function onlyNumber(obj){
	let val = obj.val().replace(/[^0-9]/g, ""); //입력값이 숫자가 아니면 공백
	$("#"+obj.prop('id')+"").val(val);
}

function birthDayCheck(id, alertText){
	var flag = false;
	$input = $('#' + id);
	var dateStr = $input.val();	
    
    var today = new Date(); // 날짜 변수 선언
	var yearNow = today.getFullYear(); // 올해 연도 가져옴
    
    if (dateStr.length =8) {
	
		var year = Number(dateStr.substr(0,4)); // 입력한 값의 0~4자리까지 (연)
	    var month = Number(dateStr.substr(4,2)); // 입력한 값의 4번째 자리부터 2자리 숫자 (월)
	    var day = Number(dateStr.substr(6,2)); // 입력한 값 6번째 자리부터 2자리 숫자 (일)
	
		// 연도의 경우 1900 보다 작거나 yearNow 보다 크다면 false를 반환합니다
		if (1900 > year || year > yearNow){
			c_alert(alertText, C_FAIL);
			$input.focus();
			flag = false;
		}else if (month < 1 || month > 12) {
		    		
	    	c_alert(alertText, C_FAIL);
			$input.focus();
			flag = false;
		    
	    }else if (day < 1 || day > 31) {
		    	
	    	c_alert(alertText, C_FAIL);
			$input.focus();
			flag = false;
		    	
	    }else if ((month==4 || month==6 || month==9 || month==11) && day==31) {
		    	 
	    	c_alert(alertText, C_FAIL);
			$input.focus();
			flag = false;
		    	 
	    }else if (month == 2) {
		    	 
	       	var isleap = (year % 4 == 0 && (year % 100 != 0 || year % 400 == 0));
		       	
	     	if (day>29 || (day==29 && !isleap)) {
		     		
		     	c_alert(alertText, C_FAIL);
				$input.focus();
			flag = false;
		    	
			}else{
				flag = true;
			}//end of if (day>29 || (day==29 && !isleap))
		     	
	    }else{
	    	flag = true;
		}
	}
	
	return flag;
}