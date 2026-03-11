/* 새 팝업 */
;(function ($) { // self_exe function start	
	
	// 팝업 Open
	$.fn.popOpen = function () {
		return this.each(function () {
			$("body").append('<div class="pop_layer"></div>');
			$(this).show();
		});
	};

	// 팝업 Close
	$.fn.popClose = function () {
		return $(this).each(function () {
			$(this).hide();
			$(".pop_layer").remove();
		})
	}
})(window.jQuery)	

/* 회원가입 */
$(function(){
		
	var check = true;
	var check01 = true;
	
	// 서비스 이용약관
	$('.check_ico_01, .check_txt_01').click(function () {
		if (check == true) {
			$('.check_ico_01').attr('src','images/mbr/chk_agr_on.png');
			check = false;
		}else {
			$('.check_ico_01').attr('src','images/mbr/chk_agr.png');
			check = true;
		}
	});

	$('.check_ico_02, .check_txt_02').click(function () {
		if (check01 == true) {
			$('.check_ico_02').attr('src','images/mbr/chk_agr_on.png');
			check01 = false;
		}else {
			$('.check_ico_02').attr('src','images/mbr/chk_agr.png');
			check01 = true;
		}
	});

	$('.mbr_join_cont input').each(function () {
		$(this).focus(function () {
			$(this).addClass('iptClr');
		});
	});
});


;(function ($) {

	$(function(){
		
		var $btnToggle = $('.btn_details');
		var $allAgrBox = $('.prm_wrap');

		var $chkAllAgr01 = $('.chk_all');
		var $check = $('.chk');	
		var $checkOpt = $('.chk.opt');	
		var $checkReq = $('.chk.req');
		var $required = $('.required');

		$allAgrBox.hide();
		

		// 동의 상세 열고 닫는 토글
		var agreeToggle = function(e) {
			var $that = $(this);
			var $eachBox = $that.parent().find("+.prm_wrap");
			var $eachToggle = $that.siblings(".btn_details");

			$eachToggle.show();


			// this가 checkbox인지 아닌지
			if (!$that.is(':checkbox')) {
				e.preventDefault();		

				if ($eachBox.is(':hidden')) {
					$eachBox.removeClass("fix_h").show();
					$that.text('닫기');
				}else {
					$eachBox.hide();
					$that.text('보기');
				}
			}else {
				if ($eachBox.is(':hidden')) {
					$eachBox.removeClass("fix_h").show();
					$that.text('닫기');
				}else {
					$eachBox.hide();
					$that.text('보기');
				}				
			}	
		};

		// 버튼 클릭 시
		$btnToggle.each(function () {		
			var $this = $(this);
			$this.on("click", agreeToggle);
		});

		// 전체동의
		$chkAllAgr01.change(function () {
			$required.show().addClass("fix_h");
			$checkOpt.prop('checked', $(this).prop("checked"));
			$checkReq.prop('checked', $(this).prop("checked"));
//			$(".btn_opt").trigger("click");
		});
	});

})(jQuery);

// email 선택입력, 직접입력
$(function(){
	var $emailSelect = $('#email_slt');
	$emailSelect.on("change", function () {
		if ($emailSelect.find("option:selected").val() == "direct_ipt") {
			$('.ipt_email').show();
		}else {
			$('.ipt_email').hide();
		}
	});
});

$(function(){
	$('#checkedAll').click(function() {
		if($('#checkedAll').prop('checked')){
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
	})
});

// email 선택입력, 직접입력
$(function(){
	var $emailSelect = $('#email_select');
	$emailSelect.on("change", function () {
		if ($emailSelect.find("option:selected").val() == "direct_ipt") {
			$('#view6').val("1");
			$('#view7').val("0");
			$('.ipt_email').show();
		}else {
			$('#view6').val("0");
			$('#view7').val("1");
			$('.ipt_email').hide();
		}
	});
});