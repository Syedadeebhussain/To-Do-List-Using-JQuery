// enter
$('input').keypress(function(e){
    if(e.which == 13){
        let task=$(this).val()
        $('ul').append(`<li><span>x</span>${task}</li>`);
        $(this).val('');
    }
})
$('ul').on('click','span',function(e){
     e.stopPropagation();
     $(this).parent().fadeOut(500,function(){
        $(this).remove();
     });
})

$('ul').on('click','li',function(){
    $(this).toggleClass('done');
})

$('#plus').click(function(){
    $('input').fadeToggle();
});