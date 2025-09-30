$(function(){
  const $modal = $('#interview');
  const $video = $('#interviewVideo');

  function openModal(){
    $modal.addClass('open').attr('aria-hidden', 'false');
    if ($video.length) {
      try { $video[0].currentTime = 0; $video[0].play(); } catch(e){}
    }
  }
  function closeModal(){
    $modal.removeClass('open').attr('aria-hidden', 'true');
    if ($video.length) {
      try { $video[0].pause(); } catch(e){}
    }
  }

  // My Name 클릭 → 열기
  $('#openinterview').on('click', function(e){
    e.preventDefault();
    openModal();
  });

  $('#closeinterview').on('click', function(){
    closeModal();
  });

  $modal.on('click', function(e){
    if ($(e.target).is($modal)) closeModal();
  });

  $(document).on('keydown', function(e){
    if (e.key === 'Escape' && $modal.hasClass('open')) closeModal();
  });

   
    $(window).scroll(function(){
        if($ (window).scrollTop()>=200){

            $('.gotop').fadeIn()
        } else{

            $('.gotop').fadeOut()
        }
        
    })
    
    
    $('.gotop').click(function(e){
  
        e.preventDefault()
        $('html, body').animate({
            scrollTop : 0
        },500)
    })

    $(window).scroll(function(){
        $('.item').each(function(){
            if($(this).offset().top <= $(window).scrollTop() + 250) {
                let idx = $(this).index()
                $('header ul li').removeClass('on')
                $('header ul li').eq(idx).addClass('on')
            }
        })
    })
    
  
    $('header ul li').click(function(){
        // 클릭한 li 색이 바뀜
        $('header ul li').removeClass('on')
        $(this).addClass('on')
        // 해당하는 영역으로 이동
        let idx = $(this).index()
        let sd = $('main > *').eq(idx).offset().top
        $('html, body').animate({
            scrollTop : sd
        },500)
    }) 



     $('.grid-2 li').each(function(index, el){
        $(el).mouseenter(function(){
            $(this).find('iframe')[0].play()
        })
        $(el).mouseleave(function(){
            $(this).find('iframe')[0].pause()
            // 처음부터 재생
            $(this).find('iframe')[0].currentTime = 0
        })
        // 클릭 했을 때
        $(el).click(function(){
            const title = $(this).find('h3').text()
            const text = $(this).find('p').text()
            const iframesrc = $(this).find('iframe').attr('src')

            $('.popup').find('h2').text(title)
            $('.popup').find('p').text(text)
            $('.popup').find('iframe').attr('src', iframesrc)

            $('.popup').addClass('on')
            $('.popup').find('iframe')[0].play()
        })
    })
    $('.popup button').click(function(){
        $('.popup').removeClass('on')
        $('.popup').find('iframe')[0].pause()
        $('.popup').find('iframe')[0].currentTime = 0
    })
});