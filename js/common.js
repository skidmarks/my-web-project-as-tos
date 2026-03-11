document.write('<script src="/js/common/basic/validate.js"></script>');
document.write('<script src="//t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js"></script>');

var isSendAuth = "";
var isConfAuth = "";
var url = "";
	
Date.prototype.YYYYMMDDHHMMSS = function () {
  var yyyy = this.getFullYear().toString();
  var MM = pad(this.getMonth() + 1,2);
  var dd = pad(this.getDate(), 2);
  var hh = pad(this.getHours(), 2);
  var mm = pad(this.getMinutes(), 2)
  var ss = pad(this.getSeconds(), 2)

  return yyyy +  MM + dd+  hh + mm + ss;
}

function pad(number, length) {
  var str = '' + number;
  while (str.length < length) {
    str = '0' + str;
  }
  return str;
}

$(function(){
	
	if($('.check_num').length>0){
		
		//누적 고객 건수
		var param = {groupCd : $(".check_num").attr("data-groupCd")};
		$.ajax({
			type : 'POST',
			url: '/event/getCustCnt-ajax',
			dataType: 'json',
			contentType: 'application/json; charset=utf-8',
			data: JSON.stringify(param),
			async: false,
			success: function(data){
				$(".check_num").append("<p>최근 ("+data.startDate+"~"+data.endDate+") <span>"+data.cnt+"명의 고객님</span>이 더열심히 페이지를 통해 보험료 확인을 하였습니다!</p>");
			},
			error: function(jqXHR){
				return false;
			}
		});
	}
	
	$("#confirmSide").on('click', function (e) {
		e.preventDefault();
		if(!confirmSide()) return;
		join();
	});
	
	if($('input[name=requestCnt]').length>0){
		//상담 신청 건수
		$.ajax({
		type : 'POST',
		url: '/event/getRequestCnt-ajax',
		dataType: 'json',
		contentType: 'application/json; charset=utf-8',
		async: false,
		success: function(data){
			alert(data.msg);
			isSendAuth = "Y";
		},
		error: function(jqXHR){
			return false;
		}
	});
	}
	
	/**참여하기 버튼**********************************************************/
	$("#confirmation").on('click', function (e) {	
		e.preventDefault();
		if($('input[name=name]').length>0){
			//1-1. 이름 체크
			if(!nameCheck()) return;
		}
		
		if($('input[name=sex]').length>0){
			//1-2. 성별
			if(!genderCheck()) return;
		}
		
		if($('input[name=birthDay]').length>0){
			//1-3. 생년월일
			var length = $('input[name=birthDay]').attr("maxlength");
			if(length == 'null') length = 8;
			if(!birthCheck(length)) return;
		}
		
		if($('select[name=telecom]').length>0){
			//1-4. 통신사
			var telecomValue = $('select[name=telecom]').val();
			if(!telecomValue){
				alert("통신사를 선택해주세요. ");
				$('select[name=telecom]').focus();
				return false;
			}
		}
		
		if($('input[name=mpNo]').length>0){
			//1-4. 핸드폰 번호
			if(!mobileCheck()) return;
		}
		
		/*핸드폰 번호 예외 : 옥션*/
		if($('input[name=mobile_no2]').length>0 && $('input[name=mobile_no3]').length>0){
			//1-4. 핸드폰 번호
			if(!mobileCheck()) return;
		}
		
		if($('input[name=email1]').length>0){
			//1-5. 이메일
			if(!emailCheck()) return;
		}
		
		if($('input[name=confirmAuthKey]').length>0){
			//1-8. 본인 인증
			if(!authKeyCheck()) return;
		}
		console.log("isConfAuth:"+isConfAuth);
		//본인인증 확인 버튼
		if($('button[name=confirmAuthBtn]').length>0){
			if(isConfAuth != 'Y'){
				$('#confirmAuthKey').focus();
				alert("인증을 완료해주세요.");
				return;
			}
		}

        if($('select[name=etc2]').length>0){
            //1-7. 거주지 //방문일시
            var etcValue = $('select[name=etc2]').val();
            if(!etcValue){
                var etcText = $('select[name="etc2"]').attr('attr-name');
                alert(etcText+" 선택해주세요. ");
                $('select[name=etc2]').focus();
                return false;
            }
        }
		
		if($('select[name=address]').length>0){
			//1-7. 거주지
			var etcValue = $('select[name=address]').val();
			if(!etcValue){
				//var etcText = $('select[name="address"]').attr('attr-name');
				alert("거주지를 선택해주세요. ");
				$('select[name=address]').focus();
				return false;
			}
		}

        if($('input[name=zipcode]').length>0){
            //주소
            var etcValue = $('input[name=zipcode]').val();
            if(!etcValue){
                alert("우편번호를 입력해주세요. ");
                $('input[name=zipcode]').focus();
                return false;
            }
        }

        if($('input[name=address]').length>0){
            //주소
            var etcValue = $('input[name=address]').val();
            if(!etcValue){
                alert("주소를 입력해주세요. ");
                $('input[name=address]').focus();
                return false;
            }
        }

        if($('input[name=addrDetail]').length>0){
            //주소
            var etcValue = $('input[name=addrDetail]').val();
            if(!etcValue){
                alert("상세 주소를 입력해주세요. ");
                $('input[name=addrDetail]').focus();
                return false;
            }
        }



        //상품유형
        if($('select[name=etc5]').length>0){
            var favProduct = $('select[name=etc5]').val();
            if(!favProduct){
                var etcText = $('select[name="etc5"]').attr('attr-name');
                alert(etcText+"을 선택해주세요. ");
                $('select[name=etc5]').focus();
                return false;
            }
        }

        //연락방법
        if($('select[name=etc6]').length>0){
            var contactType = $('select[name=etc6]').val();
            if(!contactType){
                var etcText = $('select[name="etc6"]').attr('attr-name');
                alert(etcText+"을 선택해주세요. ");
                $('select[name=etc6]').focus();
                return false;
            }
        }


        /*if($('select[name=etc7]').length>0){
            var prefTime = $('select[name=etc7]').val();
            if(!prefTime){
                var etcText = $('select[name="etc7"]').attr('attr-name');
                alert(etcText+"을 선택해주세요. ");
                $('select[name=etc7]').focus();
                return false;
            }
        }*/

        //문의내용
        if($('select[name=memo]').length>0){
            var consultMsg = $('select[name=memo]').val();
            if(!consultMsg){
                var etcText = $('select[name="memo"]').attr('attr-name');
                alert(etcText+"을 선택해주세요. ");
                $('select[name=memo]').focus();
                return false;
            }
        }
		
		//1-7. 체크박스
		if(!confirm()) {
			return false;
		}
		
		//1-6. 본인 식별
		if(!authCheck()) {
			return false;
		}
		
		join();
		
		//본인 인증의 경우 서버단에서 다시 한번 체크 예정. 값이 null이 아니면 체크 예정
    });
    
    $("#confirm").on('click', function (e) {	
		e.preventDefault();
		
		if($('input[name=q_checker]').length>0){
			var selectedValue = $('input[name="q_checker"]:checked').val();
			if(typeof selectedValue === 'undefined'){
				alert("퀴즈를 풀어주세요");
				return;
			}
		}
		
		if($('input[name=confirmAuthKey]').length>0){
			//1-8. 본인 인증
			if(!authKeyCheck()) return;
		}
		
		//본인인증 확인 버튼
		if($('button[name=confirmAuthBtn]').length>0){
			if(isConfAuth != 'Y'){
				alert("인증을 완료해주세요.");
				return;
			}
		}
		join();
		
		//본인 인증의 경우 서버단에서 다시 한번 체크 예정. 값이 null이 아니면 체크 예정
    });
    
    /**********************************************************************/
	
	//접속 시간
	var connectedDate = new Date();
	$("#connectedDate").val(connectedDate.YYYYMMDDHHMMSS());
	
	/**경품 유의 사항 관련****************************************************/
	$("#btnShowCouponInfo").on('click', function () {	
		$("#layerCouponInfo").css('display','block');
    });
	
	$("#btnHideCouponInfo").on('click', function () {		
		$("#layerCouponInfo").css('display','none');
    });
	/*********************************************************************/
	
	/**이메일 직접 입력 관련****************************************************/
/*	var email_slt = $(".email_slt");
	var manual_ipt = $(".drt_ipt");
	var btn_select_box = $(".btn_show_select");
	
	$("#btnHideCouponInfo").on('change', function () {		
		$("#layerCouponInfo").css('display','none');
    });
	
	$(".email_slt").on('change', function() {
		
		if($(this).val() == "manual") {
			$(this).css('display','none');
			manual_ipt.css('display','inline-block');
			 $("input[name=emailsite2]").focus();
		}
	});
	btn_select_box.on('click', function() {
		manual_ipt.css('display','none');
		email_slt.css('display','inline-block');
		$(".email_slt option:eq(0)").prop("selected", true);
		email_slt.focus();
	});*/
	
	
	/*********************************************************************/
	
	/**전체 선택 관련********************************************************/
	if(!$("#checkedAll, #checkedAll2,#all-checker").length ){return;}

	$('#checkedAll').click(function() {
		if($('#checkedAll').prop('checked')){
			$('input[name=checkedAll2]:checkbox').each(function(){
				$(this).prop('checked',true);
			});
			$('input[name=agree]:checkbox').each(function(){
				$(this).prop('checked',true);
			});
			$('input[name=subAgree]:checkbox').each(function(){
				$(this).prop('checked',true);
			});
			$('input[name=agree_val_checkbox]:checkbox').each(function(){
				$(this).prop('checked',true);
			});
		}else{
			$('input[name=checkedAll2]:checkbox').each(function(){
				$(this).prop('checked',false);
			});
			$('input[name=agree]:checkbox').each(function(){
				$(this).prop('checked',false);
			});
			$('input[name=subAgree]:checkbox').each(function(){
				$(this).prop('checked',false);
			});
			$('input[name=agree_val_checkbox]:checkbox').each(function(){
				$(this).prop('checked',false);
			});
		}
	});
	/*********************************************************************/
	$('input[name=emailsite2]').bind("keyup", function(){
	     $(this).val($(this).val().toLowerCase());
	});
	
});

/**이메일 직접입력 예외 : 옥션 */
function view6chk(){
	$(".check_type_select").css('display','none');
	$(".check_type_write").css('display','inline');
	$("input[name=emailsite2]").focus();
}

function view7chk(){
	$(".check_type_write").css('display','none');
	$(".check_type_select").css('display','inline');
	$(".email_slt option:eq(0)").prop("selected", true);
}

//1. 제약조건 검사
/////////////////////////////////////////////////////////
function nameCheck(){
	var name_pattern = /([^가-힣\x20])/i; 
	var name = $('input[name=name]');
	//1-1. 이름 체크
	if(name.val().length < 2 || name.val().length > 7)
	{
		alert("이름은 여섯글자 이하로 입력하세요.");
		name.focus();
		return false;
	}

	for(var i=0; i<name.val().length; i++)
	{
		if((name.val().charCodeAt(i) >=0 && name.val().charCodeAt(i) <= 127) || name.val().match(name_pattern))
		{
			alert("한글만 입력해주세요.(특수기호, 공백 사용 불가)");
			name.val("");
			name.focus();
			return false;
		}
	}

    let ecuResult = false;
    var param = {name : name.val()}
    $.ajax({
        type : 'POST',
        url: '/event/validator-ajax',
        dataType: 'json',
        contentType: 'application/json; charset=utf-8',
        data : JSON.stringify(param),
        async: false,
        success: function(data){
            if(data){
                ecuResult = data;
                return false;
            }
        },
        error: function(jqXHR){
            return false;
        }
    });

    if (ecuResult === true) {
            alert("이름을 정확히 입력해주세요.");
            name.val("");
            name.focus();
            return false;
    }

	return true;
}

function checkEucValidate(name){
    var param = {name : name}

    $.ajax({
        type : 'POST',
        url: '/event/validator-ajax',
        dataType: 'json',
        contentType: 'application/json; charset=utf-8',
        data : JSON.stringify(param),
        async: false,
        success: function(data){
            if(data){
                alert(data);
                return false;
            }
        },
        error: function(jqXHR){
            return false;
        }
    });

    return true;
}

function genderCheck(){
	//1-2. 성별
	var sex = $("input:radio[name=sex]");
	if(!sex.is(":checked")){
		alert("성별을 선택해주세요");
		sex.focus();
		return false;
	}
	return true;
}

function birthCheck(num){
	//1-3. 생년월일
	var birthDate = $('input[name=birthDay]');
	var date = birthDate.val();
	
	if(birthDate.val().length < num){
		alert("생년월일은 "+num+"자리로 입력해주세요");
		birthDate.focus();
		return false;
	}
	
	if(!vldtNum(birthDate.val())){
		alert("생년월일에 숫자를 입력하세요");
		birthDate.focus();
		return false;
	}
	
	var date_pattern = /^(19|20)\d{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[0-1])$/;
	if(birthDate.val().length == 6){
		date_pattern = /^\d{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[0-1])$/;
		date = "19" +date;
	}else{
		var yearCheck = birthDate.val().substring(0,2);
		if("19" != yearCheck&&"20"!=yearCheck)
		{
			alert("생년월일을 확인해 주세요.");
			birthDate.val("");
			birthDate.focus();
			return false;
		}
	}
	
	if(!date_pattern.test(birthDate.val())){
		alert("생년월일에 날짜가 잘못되었습니다. 확인해주세요");
		birthDate.val("");
		birthDate.focus();
		return false;
	}
	
	if(!chkLastDay(date.substring(0,4), date.substring(4,6), date.substring(6,8)))
	{
		alert("생년월일에 날짜가 잘못되었습니다. 확인해주세요");
		birthDate.val("");
		birthDate.focus();
		return false;
	}
	return true;
}

function mobileCheck(){
	//1-4. 핸드폰 번호
	var mobile_no1, mobile_no2, mobile_no3;
	var phone_pattern =/^01([0|1|6|7|8|9]?)-?([0-9]{3,4})-?([0-9]{4})$/;
	var mp_no = $('input[name=mpNo]');
	
	// 예외 : 옥션 (추가코드-전화번호를 나눠서 입력받는 경우)
	mobile_no1 = $("select[name=mobile_no1]").val();
	mobile_no2 = $("input[name=mobile_no2]").val();
	mobile_no3 = $("input[name=mobile_no3]").val();
	
	if(mp_no.length<=0)
	{
		$("#applicationForm").prepend("<input type='hidden' name='mpNo' id='mobile_no'>");
		mp_no = $('input[name=mpNo]');		
	}
	
	if($("select[name=mobile_no1]").length>0)
	{
		$("#mobile_no").val(mobile_no1 + "-" + mobile_no2 + "-" + mobile_no3);
	}
	// 예외 종료
	
	var mobile_no = mp_no.val().replace(/-/gi,"");
	
	if ( mp_no.val() == "" || mobile_no == "") 
	{ 
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	if(!phone_pattern.test(mobile_no)){ 
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	
	var mpNo_length = mobile_no.length;
	if(mpNo_length<10){
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	
	if(mpNo_length == 10){
		mobile_no1 = mobile_no.substring(0, 3);
		mobile_no2 = mobile_no.substring(3, 6);
		mobile_no3 = mobile_no.substring(6);
	}else{
		mobile_no1 = mobile_no.substring(0, 3);
		mobile_no2 = mobile_no.substring(3, 7);
		mobile_no3 = mobile_no.substring(7);
	}
	
	if(mobile_no1 != "010" && mobile_no1 != "011" && mobile_no1 != "016" && mobile_no1 != "017" && mobile_no1 != "018" && mobile_no1 != "019"){
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	
	if (mobile_no2.length < 3) { 
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	if(!vldtNum(mobile_no2))
	{
		alert("휴대폰번호에 숫자를 입력하세요.");
		mp_no.focus();
		return false;
	}
	if (mobile_no2.substring(0,1) == '0') {
		alert("휴대폰번호 앞자리에 '0'을 입력할 수 없습니다.");
		mp_no.focus();
		return false;
	}
	if (mobile_no1 == '010' && mobile_no2.length < 4) {
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	if (mobile_no1 != '010' && mobile_no2.length > 3) {
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	if (mobile_no3.length < 4) { 
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	if(!vldtNum(mobile_no3))
	{
		alert("휴대폰번호에 숫자를 입력하세요.");
		mp_no.focus();
		return false;
	}
	
	return true;
}

function emailCheck(){
	//1-5. 이메일
	var email1 = $('input[name=email1]');
	var emailsite1 = $("select[name=emailsite1]");
	var emailsite2 = $('input[name=emailsite2]');
	if(email1.val().length < 1 || email1.val().match(/[\s]/g)|| email1.val().match("@"))
	{
		alert("이메일 주소를 정확하게 입력하세요! (특수기호, 공백 사용 불가)");
		email1.focus();
		return false;
	}
	
	for(i=0; i<email1.val().length; i++) 
	{
		if( ((email1.val().charCodeAt(i) > 0x3130 && email1.val().charCodeAt(i) < 0x318F) || (email1.val().charCodeAt(i) >= 0xAC00 && email1.val().charCodeAt(i) <= 0xD7A3)) ) 
		{
			alert("email 주소에 한글을 입력하실수 없습니다");
			email1.val("");
			email1.focus();
			return false;
		}
	}
	
	//직접 입력
	if($(".email_slt").css("display") == "none" || $(".check_type_select").css("display") == "none"){
		if(emailsite2.val().length < 1 || emailsite2.val().match(/[\s]/g))
		{
			alert("이메일 주소를 정확하게 입력하세요! (특수기호, 공백 사용 불가)");
			emailsite2.focus();
			return false;
		}
		
		if(emailsite2.val().indexOf("@") >= 0)
		{
			alert("@ 이후에 들어갈 메일 서버의 주소만을 입력하세요!");
			emailsite2.focus();
			return false;
		}
		
		for(i=0; i<emailsite2.val().length; i++) 
		{
			if( ((emailsite2.val().charCodeAt(i) > 0x3130 && emailsite2.val().charCodeAt(i) < 0x318F) 
				|| (emailsite2.val().charCodeAt(i) >= 0xAC00 && emailsite2.val().charCodeAt(i) <= 0xD7A3)) ) 
			{
				alert("email 주소에 한글을 입력하실수 없습니다");
				emailsite2.val("");
				emailsite2.focus();
				return false;
			}
		}
		
		var emailExp = /^[0-9a-zA-Z]([-_\.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_\.]?[0-9a-zA-Z])*\.[a-zA-Z]{2,3}$/i;
		var email = email1.val() + "@" + emailsite2.val();
		
		if(!email.match(emailExp)){
			alert("이메일 주소를 정확하게 입력하세요! (특수기호, 공백 사용 불가)");
			emailsite2.focus();
			return false;
		}
		$("#email").val(email);
	}else{
		var emailIdx = $("select[name=emailsite1] option").index( $("select[name=emailsite1] option:selected") );
		
		if(emailIdx == 0 || emailsite1.val().match(/[\s]/g)|| emailsite1.val().match("@"))
		{
			alert("메일 주소를 정확히 선택하세요! (특수기호, 공백 사용 불가)");
			emailsite1.focus();
			return false;
		}
		
		
		emailsite2.val("");
		var email = email1.val() + "@" + emailsite1.val();
		
		var emailExp = /^[0-9a-zA-Z]([-_\.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_\.]?[0-9a-zA-Z])*\.[a-zA-Z]{2,3}$/i;
		
		if(!email.match(emailExp)){
			alert("이메일 주소를 정확하게 입력하세요! (특수기호, 공백 사용 불가)");
			emailsite1.focus();
			return false;
		}
		
		$("#email").val(email);
	}
		
		
	return true;
}

function authCheck(){
	//1-6. 본인 식별
	let flag = false;	
	var params = jQuery("#applicationForm").serialize();
	$.ajax({
		type : 'POST',
		url: '/event/nameCheck-ajax',
		dataType: 'html',
		contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
		data: params,
		async: false,
		success: function(result){
			var result = JSON.parse(result)
			if(result.result!=1){
				alert(result.msg);
				return flag;
			}else{
				flag = true;
			}
		},
		error: function(jqXHR){
			//alert(jqXHR.status);
			alert("오류가 발생하였습니다.");
			return false;
		}
	});
	return flag;
}

function join(){
	const $btn = $('.btn_main_quest');
	const originalId = $btn.attr('id');

	/*$('.btn_main_quest').removeAttr('id');
	$(".btn_main_quest").off("click");*/ 
	$btn.removeAttr('id');
	
	$btn.css({
	    'pointer-events': 'none',
	    'cursor': 'not-allowed'
	  });
	
	let addEventMap = [];
	$("[data-target='addEvent']").each(function () {
		
		let name = $(this).attr("name");
		let value = "";
		
		if(name){
			if ($(this).attr("type") === "checkbox") {
				
				let existing = addEventMap.find(item => item.name === name);
				
				if(!existing){
					let checkedBoxes = $("input[name='" + $(this).attr("name") + "']:checked");
					if (checkedBoxes.length > 1) {
				        value = checkedBoxes.map(function () {
				            return $(this).val() ? $(this).val() : "true";
				        }).get().join(","); 
				     }
				     
				     // 단일 값일 경우 빈 값 방지: 만약 값이 하나라면 그대로 반환
					if (checkedBoxes.length === 1 && value === "") {
					    value = checkedBoxes.val(); // 단일 체크된 값 반환
					}
			     
					addEventMap.push({ name: name, value: value });
				}
			} else if($(this).attr("type") === "radio"){
				let existing = addEventMap.find(item => item.name === name);
				
				if(!existing){
					let checkedRadio = $("input[name='" + $(this).attr("name") + "']:checked");
				    if (checkedRadio.length) {
				        value = checkedRadio.val();
				    }
					addEventMap.push({ name: name, value: value });
				}
			}else{
				addEventMap.push({
		            name: $(this).attr("name"),
		            value: $(this).val()
		        });
			} 
		} 
        
    });
    
    /*$("[data-target='addEvent']").each(function () {
        let key = $(this).attr("name");
        let value = $(this).val(); // 값 가져오기

        if (key) {
            addEventMap[key] = value;
        }
    });*/
    console.log(addEventMap);
	//모듈로 전환 ajax
	$("#applicationForm").ajaxSubmit({
		beforeSubmit: function (formData, jqForm, options) {
            // 기존 form 데이터 유지하면서 추가 데이터 삽입
            console.log(formData); 
            let jsonString = JSON.stringify(addEventMap);
            console.log(jsonString); 
            formData.push({name:"addEventMap",value: jsonString});
            return true;
         },success: function(result) {
            console.log(result);
        	if(result.code!=1){
				$btn.attr('id', originalId);
				
				$btn.css({
		        	'pointer-events': 'auto',
		        	'cursor': 'pointer'
		      	});
		      
				alert(result.value);
			}else{
				
				if($(".answer_bg").length>0){
					$(".answer_bg").css('display','block');
					$(".answer_layer").css('display','block');
					//url = result.value;
					//location.href=result.value;
					$(".btn_close_answer").on('click', function (e) {	
						e.preventDefault();
						location.href=result.value;
				    });
				}else{
					location.href=result.value;
				}
				
			}
        	  
          },error: function (jqXHR, textStatus, errorThrown) {
			alert("오류가 발생하였습니다.");
			}
	 	});
}

function authKeyCheck(){
	
	//인증번호 버튼 클릭여부 체크 필요
	if(isSendAuth != "Y"){
		/*var text = $('button[name="authKeyBtn"]').html();
		
		if(text === 'undefined'){
			text = "인증번호 받기";
		}*/
		
		$('#confirmAuthKey').focus();
		alert("인증번호를 확인해주세요.");
		return;
	}
	
	if($("#confirmAuthKey").val() == ""){
		$('#confirmAuthKey').focus();
		alert("인증번호를 확인해주세요.");
		return false;
	}
	
	return true;
}
/////////////////////////////////////////////////////////

function maxLengthCheck(object){
    if (object.value.length > object.maxLength){
        object.value = object.value.slice(0, object.maxLength);
    }    
}

function chkLastDay(cust_year, cust_month, cust_day)
{
	var year = cust_year;
	var month = cust_month;
	var day = cust_day;

	if(month < 10)
		month = month.substring(2,1);

	if(day < 10)
		day = day.substring(2,1);

	var Last_day = get_Day(year,month-1); // 달의 마지막 일을 구합니다.

	if(day > Last_day)
	{
		return false;
	}
	else
	{
		return true;
	}
}

function get_Day(year, month)
{
	var Last_Mon = new Array(31,29,31,30,31,30,31,31,30,31,30,31);
	var Mon2;
	// ==> 윤년체크
	if(year%4 == 0)
	{
		Mon2=true;
	}
	if(year%100 == 0)
	{
		Mon2=false;
	}
	if(year%400 == 0)
	{
		Mon2=true;
	}

	Last_Mon[1] = (Mon2) ? 29:28;

	return Last_Mon[month];
}

function getMobileAuthKey(){
	//1-4. 핸드폰 번호 체크
	
	if(!mobileCheck()) return false;
	
	var param = {authlength : $('input[name=confirmAuthKey]').attr("maxlength"),
				mpNo : $('input[name=mpNo]').val(),
				objectId : $('#objectId').val()}
	
	$.ajax({
		type : 'POST',
		url: '/event/getAuthKey-ajax',
		dataType: 'json',
		contentType: 'application/json; charset=utf-8',
		data : JSON.stringify(param),
		async: false,
		success: function(data){
			alert(data.msg);
			//$("#isSendAuth").val("Y");
			isSendAuth = "Y";
			sendAuthNum();
		},
		error: function(jqXHR){
			return false;
		}
	});
}

var timer;
var isRunning = false;

function sendAuthNum(){
	
    // 남은 시간(초)
    var leftSec = 60*3,
    display = document.querySelector('.timer');
    // 이미 타이머가 작동중이면 중지
    if (isRunning){
        clearInterval(timer);
    }
    startTimer(leftSec, display);
}

function startTimer(count, display) {
    var minutes, seconds;
    timer = setInterval(function () {
        minutes = parseInt(count / 60, 10);
        seconds = parseInt(count % 60, 10);
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;
        display.textContent = minutes + ":" + seconds;
        // 타이머 종료
        if (--count < 0) {
            clearInterval(timer);
            display.textContent = "";
            isRunning = false;
            alert('인증 시간이 초과되었습니다.\n인증번호를 다시 받으세요.');
    		/*$(".error").show();
			$(".completed").hide();*/
        }
    }, 1000);
    isRunning = true;
}

function confirmAuthNo(){
	if(!authKeyCheck()) return;
	
	var param = {authNo : $('input[name=confirmAuthKey]').val(),
				toMpNo : $('input[name=mpNo]').val(),
				objectId : $('#objectId').val()}
	
	$.ajax({
		type : 'POST',
		url: '/event/authKeyConfirm-ajax',
		dataType: 'json',
		contentType: 'application/json; charset=utf-8',
		data : JSON.stringify(param),
		async: false,
		success: function(data){
			
			alert(data.msg);
			if(data.result == 1){
				var display = document.querySelector('.timer');
				clearInterval(timer);
	        	display.textContent = "";
	        	isRunning = false;
	        	//$("#isConfAuth").val("Y");
	        	isConfAuth = "Y";
			}
			
		},
		error: function(jqXHR){
			return false;
		}
	});
	
	// Note: do not modify DOM signaling here; UI coordination is handled in main.html
}

//사이드 바 제약조건
//1. 제약조건 검사
/////////////////////////////////////////////////////////
function sideNameCheck(){
	var name_pattern = /([^가-힣\x20])/i; 
	var name = $('input[name=name_side]');
	//1-1. 이름 체크
	if(name.val().length < 2 || name.val().length > 7)
	{
		alert("이름은 여섯글자 이하로 입력하세요.");
		name.focus();
		return false;
	}
	
	for(var i=0; i<name.val().length; i++)
	{
		if((name.val().charCodeAt(i) >=0 && name.val().charCodeAt(i) <= 127) || name.val().match(name_pattern))
		{
			alert("한글만 입력해주세요.(특수기호, 공백 사용 불가)");
			name.val("");
			name.focus();
			return false;
		}
	}
	
	return true;
}

function sideGenderCheck(){
	//1-2. 성별
	var sex = $("input:radio[name=sex_side]");
	if(!sex.is(":checked")){
		alert("성별을 선택해주세요");
		sex.focus();
		return false;
	}
	return true;
}

function sideBirthCheck(num){
	//1-3. 생년월일
	var birthDate = $('input[name=jumin_no_side]');
	var date = birthDate.val();
	
	if(birthDate.val().length < num){
		alert("생년월일은 "+num+"자리로 입력해주세요");
		birthDate.focus();
		return false;
	}
	
	if(!vldtNum(birthDate.val())){
		alert("생년월일에 숫자를 입력하세요");
		birthDate.focus();
		return false;
	}
	
	var date_pattern = /^(19|20)\d{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[0-1])$/;
	if(birthDate.val().length == 6){
		date_pattern = /^\d{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[0-1])$/;
		date = "19" +date;
	}else{
		var yearCheck = birthDate.val().substring(0,2);
		if("19" != yearCheck&&"20"!=yearCheck)
		{
			alert("생년월일을 확인해 주세요.");
			birthDate.val("");
			birthDate.focus();
			return false;
		}
	}
	
	if(!date_pattern.test(birthDate.val())){
		alert("생년월일에 날짜가 잘못되었습니다. 확인해주세요");
		birthDate.val("");
		birthDate.focus();
		return false;
	}
	
	if(!chkLastDay(date.substring(0,4), date.substring(4,6), date.substring(6,8)))
	{
		alert("생년월일에 날짜가 잘못되었습니다. 확인해주세요");
		birthDate.val("");
		birthDate.focus();
		return false;
	}
	return true;
}

function sideMobileCheck(){
	//1-4. 핸드폰 번호
	var mobile_no1, mobile_no2, mobile_no3;
	var phone_pattern =/^01([0|1|6|7|8|9]?)-?([0-9]{3,4})-?([0-9]{4})$/;
	var mp_no = $('input[name=mobile_no_side]');
	
	var mobile_no = mp_no.val().replace(/-/gi,"");
	
	if ( mp_no.val() == "") 
	{ 
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	
	if(!phone_pattern.test(mobile_no)){ 
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	
	var mpNo_length = mobile_no.length;
	if(mpNo_length<10){
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	
	if(mpNo_length == 10){
		mobile_no1 = mobile_no.substring(0, 3);
		mobile_no2 = mobile_no.substring(3, 6);
		mobile_no3 = mobile_no.substring(6);
	}else{
		mobile_no1 = mobile_no.substring(0, 3);
		mobile_no2 = mobile_no.substring(3, 7);
		mobile_no3 = mobile_no.substring(7);
	}
	
	if(mobile_no1 != "010" && mobile_no1 != "011" && mobile_no1 != "016" && mobile_no1 != "017" && mobile_no1 != "018" && mobile_no1 != "019"){
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	
	if (mobile_no2.length < 3) { 
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	if(!vldtNum(mobile_no2))
	{
		alert("휴대폰번호에 숫자를 입력하세요.");
		mp_no.focus();
		return false;
	}
	if (mobile_no2.substring(0,1) == '0') {
		alert("휴대폰번호 앞자리에 '0'을 입력할 수 없습니다.");
		mp_no.focus();
		return false;
	}
	if (mobile_no1 == '010' && mobile_no2.length < 4) {
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	if (mobile_no1 != '010' && mobile_no2.length > 3) {
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	if (mobile_no3.length < 4) { 
		alert("휴대폰번호를 정확하게 입력하세요.");
		mp_no.focus();
		return false;
	}
	if(!vldtNum(mobile_no3))
	{
		alert("휴대폰번호에 숫자를 입력하세요.");
		mp_no.focus();
		return false;
	}
	
	return true;
}

function execDaumPostcode() {
    new kakao.Postcode({
        oncomplete: function(data) {
            // 선택된 주소 정보를 받아 input에 넣기

            // 우편번호
            $("#zipcode").val(data.zonecode);
            // 도로명 및 지번주소
            $("#address").val(data.address);

            // 상세주소 input 포커스
            $("#addrDetail").focus();
        }
    }).open();
}