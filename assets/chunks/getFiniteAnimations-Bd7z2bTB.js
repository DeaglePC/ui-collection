function t(n){const i=n.effect?.getTiming();return i?.duration!==1/0&&i?.iterations!==1/0}function e(n,i){return n.getAnimations(i).filter(t)}export{e as g,t as i};
