// Custom JavaScript for The-Anti-Tourist portfolio piece
// Author: Travis Luong
// Version: 1.0

$(document).ready(function() {

	var mid_html;
	var content_target;
	var current_color;
	var continueAnimation = [];
	var current_images = [];
	var num_images;
	var current_pic;
	var click_shield;
	var slideShowInterval;
	init();
	
	function init() {
		bindHideAll('#left #title');
		setPanelSize();
		$('#right').css('left', '-1000px');
		$('#mid').css('left', '-200px');
		$('#nextpic').css('display', 'none');		
	}
	
	$(window).resize(function() {
		setPanelSize();
	});

	$('#main-menu a').click(function(e) {
		e.preventDefault();
		// alert(initialShowTab);
		category = $(this).html();
		color = $(this).attr('data-color');
		current_color = color;
		resetLinkColors('#left a');
		$('#main-menu span').css('color', '#FFFFFF');
		$(this).siblings().css('color', current_color);
		$(this).addClass('current');
		$(this).css('color', color);
		if ($('#nextpic')) {
			$('#nextpic').css('color', color);
		}
		$.ajax({
			type: "POST",
			url: "submenu.php",
			data: {category: category}
		}).done(function( html ) {
			mid_html = html;
			updateMid();
		});
	});

	$('#main-menu a').hover(function() {
		$('#main-menu span').html('&gt');
		color = $(this).attr('data-color');
		$(this).animate({'color' : color}, 500).clearQueue();
		$(this).siblings().animate({'color' : color}, 500).clearQueue();
		var $this = $(this);
		var this_id = $(this).attr('id');
		continueAnimation[this_id] = true;
		var count = 0;
			var animation = setInterval(function() {
				if (continueAnimation[this_id] && count < 5) {
					$this.siblings().append('&nbsp;&nbsp;&gt;');
					count++;
				} else if(continueAnimation[this_id] === false) {
					$(this).html('&gt;');
					clearInterval(animation);
				} else {
					clearInterval(animation);
				}
			}, 200);	
	}, function() {
		var this_id = $(this).attr('id');
		$('#main-menu span').html('&gt');
		continueAnimation[this_id] = false;
		if ($(this).hasClass('current') === false) {
			$(this).animate({'color' : '#ffffff'}, 500).clearQueue();
			$(this).siblings().animate({'color' : '#ffffff'}, 500).clearQueue();
			$(this).siblings().html('&gt;');
			$('#main-menu span').html('&gt;');
		};
	});

	function bindSubMenu() {
		$('#mid-inner ul li a').click(function(e) {
			e.preventDefault();
			content_target = $(this).attr('href');
			resetLinkColors('#mid a');
			$(this).css('color', current_color);
			$(this).addClass('current');
			updateRight();
		});
		$('#mid-inner a').hover(function() {
			$(this).animate({'color' : current_color}, 500).clearQueue();
		}, function() {
			if ($(this).hasClass('current') === false) {
				$(this).animate({'color' : '#ffffff'}, 500).clearQueue();
			};
		});
	}

	function setPanelSize() {
		var winHeight = $(window).height();
		var winWidth = $(window).width();
		$('body').css('height', winHeight).css('width', winWidth);
		$('#nextpic').css('top', winHeight/2);
		$('#right-inner').css('height', winHeight-120);
		$('#right-content').css('height', winHeight-300);
		$('#right-content').jScrollPane();
		$('.jspDrag').css('background', current_color); 
		$('#bg-image').css('height', winHeight).css('width', winWidth-300);
		$('#bg-image-bottom').css('height', winHeight).css('width', winWidth-300);
		// $('#right-content').css('height', winHeight-440 + 'px');
	}

	function showMid() {
		$('#mid-inner').empty().html(mid_html);
		resetLinkColors('#mid a');
		bindSubMenu();
		bindAnchorTags();
		$('#mid').animate({'left' : '0'}, 500, 'easeInOutExpo');
	}

	function showRight() {
		$('#right').animate({'left' : '50px'}, 500, 'easeInOutExpo');
		$('#nextpic').css({'display': 'block', 'color': current_color});
		$('#exit-article').css('color', current_color);
		$('.jspDrag').css('background', current_color);
		$('#meta-data a').css('color', current_color);
		current_images = [];
		$('#article-images a').each(function(index, item){
			current_images.push($(this).attr('href'));
		});
		num_images = current_images.length;
		current_pic = 0;
		$('#bg-image').css({'background-image': 'url(' + current_images[0] + ')'});
		$('#bg-image-bottom').css({'background-image': 'url(' + current_images[1] + ')'});
		bindNextPic();
		bindHideAll('#exit-article');
		bindAnchorTags();
		activateSlideshow();
	}

	function hideRight() {
		$('#right').animate({'left' : '-1000px'}, 500, 'easeInOutExpo');

	}

	function hideMid() {
		$('#mid').animate({'left' : '-200px'}, 500, 'easeInOutExpo');
	}

	function updateMid() {
		hideRight();
		$('#mid').animate({'left' : '-200px'}, 500, 'easeInOutExpo', showMid);

	}

	function updateRight() {
		$('#right').animate({'left' : '-1000px'}, 500, 'easeInOutExpo', showContent);
	}

	function showContent() {
		$.ajax({
			type: "POST",
			url: content_target,
		}).done(function(html) {
			if ($('#right-top')) {
			  	$('#right-top').remove();
			}
			if ($('#right-address')) {
			  	$('#right-address').remove();
			}
			$('#right-inner').empty().html(html);
			$('#right-top, #right-address').prependTo('#right')
			$('<div id="exit-article">X</div>').appendTo('#right-top');
			showRight();
			setPanelSize();
		});
	}

	function resetLinkColors(selector) {
		$(selector).css('color', '#ffffff').removeClass('current');
	}

	function bindHideAll(selector) {
		$(selector).click(function(e) {
			e.preventDefault();
			resetLinkColors('#left a, #main-menu span');
			hideRight();
			hideMid();
		});
	}
	
	function bindNextPic() {
		//console.log(current_images);console.log($('#nextpic'));
		$('#nextpic').unbind('click').click(function() {//alert('test');
			changePic();
		});
	}
	
	function activateSlideshow() {
		clearInterval(slideShowInterval);
		slideShowInterval = setInterval(function() {
			changePic();
		}, 10000);
	}
	
	function changePic() {
		if (click_shield === true) {
			return;
		}
		click_shield = true;
		current_pic++;
		$('#bg-image').animate({opacity: 0}, 600, function() {		
			$('#bg-image').css({'background-image': 'url(' + current_images[current_pic] + ')'}).animate({opacity: 1}, 600, function() {
				if (current_pic + 1 === num_images) {
					current_pic = -1;
				}
				$('#bg-image-bottom').css({'background-image': 'url(' + current_images[current_pic+1] + ')'});
				click_shield = false;
			});
		})
	}
	
	function bindAnchorTags() {
		$('#mid-inner a, #contact a').attr('target', '_blank');
	}
	
	
});
