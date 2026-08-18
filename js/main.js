jQuery(window).on("load", function () {
    // alert('page is loaded');
    // setTimeout(function () {
    //     alert('page is loaded and 1 minute has passed');
    // }, 60000);
    $(".about-slider").slick({
      dots: true,
      centerMode: true,
      centerPadding: '60px',
      slidesToShow: 1,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 3000,
      speed: 300,
      accessibility: true,
      responsive: [
          {
              breakpoint: 1400,
              settings: {
                //   arrows: false,
                  centerMode: true,
                  centerPadding: '40px',
                  slidesToShow: 3
              }
          },
          {
          breakpoint: 991,
          settings: {
                  centerMode: true,
                  centerPadding: '40px',
                  slidesToShow: 2
              }
          },
          {
          breakpoint: 680,
          settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '40px',
                  slidesToShow: 1
              }
          }
      ]
    });
    $(".equipment-slider").slick({
      dots: true,
      centerMode: true,
      centerPadding: '60px',
      slidesToShow: 3,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 3000,
      speed: 300,
      accessibility: true,
      variableWidth: true,
      responsive: [
          {
              breakpoint: 991,
              settings: {
                  centerMode: true,
                  centerPadding: '40px',
                  slidesToShow: 2
              }
          },
          {
              breakpoint: 680,
              settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '40px',
                  slidesToShow: 1
              }
          },
      ]
    });
    $(".reviews-slider").slick({
        dots: true,
        centerMode: true,
        centerPadding: '60px',
        slidesToShow: 3,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        speed: 300,
        accessibility: true,
        responsive: [
            // {
            //     breakpoint: 1400,
            //     settings: {
            //         centerMode: true,
            //         centerPadding: '40px',
            //         slidesToShow: 2
            //     }
            // },
            {
                breakpoint: 1260,
                settings: {
                    centerMode: true,
                    centerPadding: '40px',
                    slidesToShow: 2
                }
            },
            {
            breakpoint: 780,
            settings: {
                    arrows: false,
                    centerMode: true,
                    centerPadding: '40px',
                    slidesToShow: 1
                }
            }
        ]
    });
    // $(".works-list__img").slick({
    //     dots: true,
    //     centerMode: true,
    //     centerPadding: '60px',
    //     slidesToShow: 2,
    //     infinite: true,
    //     autoplay: true,
    //     autoplaySpeed: 3000,
    //     speed: 300,
    //     accessibility: true,
    // });
        

    $(function () {
        $(".works-list__item").on('click', function () 
        {
            $(".works-list__item").not(this).removeClass('active');
            $(this).toggleClass('active'); 
        });

        $(".burger").on('click', function () 
        {
            $(this).toggleClass('close'); 
            $(".main-menu__menu").toggleClass('close'); 
        });

        $(".burger-menu").on('click', function () 
        {
            $(".burger").toggleClass('close'); 
            $(".main-menu__menu").toggleClass('close'); 
        });
    });
});