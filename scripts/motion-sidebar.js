function showMotionSidebar(){
  const motionSidebar = document.querySelector('.motion-sidebar');
  const layer = document.querySelector('.layer');

  if(!motionSidebar.classList.contains('motion-sidebar-active')){
    motionSidebar.classList.add('motion-sidebar-active');
    layer.classList.add('layer-active');
    document.body.classList.add('body-scrolling');
  } else{
    motionSidebar.classList.remove('motion-sidebar-active');
    layer.classList.remove('layer-active');
    document.body.classList.remove('body-scrolling');
  }
}