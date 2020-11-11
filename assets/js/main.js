$(function(){
    $(window).on('scroll',function(){
        if($(window).scrollTop() > 300){
            $('.navbar').addClass('show_nav');
        }else{
            $('.navbar').removeClass('show_nav');
        }
        
    });
    $('.video-wrapper .btn-player').on('click',function(){
        $('#plyer_gallery').show();
        $('#plyer_gallery').on('click',function(){
            $(this).hide();
        });
    });
});