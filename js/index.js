$(function(){
    // #nav
    $("#nav>ul>li").hover(function(){
        // $(this).children(".sub").stop().slideDown();
        $(this).find(".sub").stop().slideDown();
    },function(){
        $(this).find(".sub").stop().slideUp();
    });
    // lnb
    $(".lnb_close").click(function(e){
        e.preventDefault();
        $(this).toggleClass("on");
    });
    $(".search").click(function(e){
        e.preventDefault();
        $(this).toggleClass("on");
    });

    // num_control
    var i=0;
    $(".num_control li").click(function(e){
        e.preventDefault();
        i=$(this).index();
        // console.log(i);
        gMoving();
    });
    // 사용자정의 함수
    function gMoving(){
        $(".num_control li").removeClass("on");
        $(".num_control li").eq(i).addClass("on");
        $(".gallery li").removeClass("on");
        $(".gallery li").eq(i).addClass("on");
    }
    setInterval(function(){
        if(i<3){
            i++;
        }
        else{
            i=0;
        }
        gMoving();
    },3000);

    $(window).scroll(function(){
        var t=$(this).scrollTop();
        if(t>300){
            $("#etc .top").show();
        }else{
            $("#etc .top").hide();
        }
    });
});