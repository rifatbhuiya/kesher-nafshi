(function () {
    "use-strict";

    // Home hero parallax effect
    $(window).on("scroll", function () {
        var scrollTop = $(this).scrollTop();
        $(".home-hero").css("background-position", "center " + (scrollTop * 0.2) + "px");
    });

    // Card slider
    $(document).ready(function(){
        $('.card-slider-key').each(function(){
            $(this).slick({
            slidesToShow: 3,
            slidesToScroll: 3,
            infinite: true,
            arrows: false,
            dots: true,
            responsive: [
                {
                breakpoint: 992,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2,
                    }
                },
                {
                breakpoint: 576,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                    }
                }
            ]
            });
        });
    });

    // Gallery slider
    $(document).ready(function(){
        $('.gallery-slider-key').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            fade: true,
            asNavFor: '.gallery-slider-nav'
        });

        $('.gallery-slider-nav').slick({
            slidesToShow: 5,
            slidesToScroll: 1,
            asNavFor: '.gallery-slider-key',
            dots: false,
            centerMode: true,
            focusOnSelect: true,
            arrows: false,
        });
    });

    // Testimonial slider
    $(document).ready(function () {
        $(".testimonial-slider-key").slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            arrows: false,
            dots: true,
        });
    });
})();