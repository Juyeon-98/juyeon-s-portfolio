$(document).ready(function () {
  $('#fullpage').fullpage({
    autoScrolling: true,
    fitToSection: true,
    scrollingSpeed: 1000,
    navigation: true,
    verticalCentered: false
  });
});

$(function () {
  $('#fullpage').fullpage({});

  $(document).on('click', '#goProfile', function(e){
    e.preventDefault();
    $.fn.fullpage.moveTo(2);
  });

  $(document).on('click', '#goWorks', function(e){
    e.preventDefault();
    $.fn.fullpage.moveTo(3);
  });

  $(document).on('click', '#goContact', function(e){
    e.preventDefault();
    $.fn.fullpage.moveTo($('.section').length);
  });
});

$(function () {
    const $squ = $('.main .vs-area .p-txt .squ');
    if(!$squ.length) return;
  
    $squ.addClass('squ-intro');
  
    $squ.one('animationend webkitAnimationEnd oAnimationEnd MSAnimationEnd', function(){
      $squ.removeClass('squ-intro');
    });
  });