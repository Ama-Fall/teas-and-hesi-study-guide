'use strict';
/* Original schematic diagrams for the TEAS / HESI quiz, drawn as
   inline SVG in an exam-and-library style: deep burgundy wine,
   cream paper, sky, mint and coral, bookmark ribbons and ruled
   pages. No gold, and no copied textbook, stock, exam or other-site
   images; every shape here is drawn in code.

   Leak rule: every diagram has a blank version, svg(false), for use
   before a question is answered and on a flashcard front. Blank
   versions contain no <text> at all and drop answer-bearing detail:
   numbers, plotted points, bars, shading, divisions, arrows,
   highlighted zones, oxygen colours, phase order and labels. What
   remains is the neutral scene so the picture sets the topic
   without giving an answer away. The labeled version, svg(true),
   appears only after answering, on a flashcard back and in Study.
   Math labels stay generic (parts of a figure, axis names), never
   a specific question's numbers or result.

   Anatomy is a study schematic with realistic proportions and
   landmarks, not a clinical atlas; colours are teaching colours. */
(function (root) {
  var C = { bg:'#2a0b16', panel:'#3a1220', card:'#451827', card2:'#542334',
    wine:'#6b2d40', line:'#8a5464', cream:'#f8edd8', paper:'#f3e5cb',
    paper2:'#e8d5b4', ink:'#381522', muted:'#dcbcb2', grey:'#a98d84',
    sky:'#8ec9e8', skyDeep:'#4d8fb8', mint:'#8fe0bd', mintDeep:'#3f9c7c',
    coral:'#ff8a73', coralDeep:'#df5b50', flesh:'#c97a6b', flesh2:'#a85a55',
    bone:'#efe0c4', dark:'#2a0b16' };
  var FONT = '"Helvetica Neue", Helvetica, "Segoe UI", Arial, system-ui, sans-serif';

  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function T(x,y,s,o){ o=o||{};
    return '<text x="'+x+'" y="'+y+'" font-size="'+(o.size||13.5)+'" fill="'+(o.fill||C.cream)+
      '" text-anchor="'+(o.anchor||'middle')+'" font-weight="'+(o.weight||750)+
      '" font-family=\''+FONT+'\'>'+esc(s)+'</text>'; }
  function ln(x1,y1,x2,y2,stroke,w,dash){ return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+
    '" stroke="'+stroke+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+
    (dash?' stroke-dasharray="'+dash+'"':'')+'/>'; }
  function circ(x,y,r,fill,stroke,w,op){ return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+
    (fill||'none')+'" stroke="'+(stroke||'none')+'" stroke-width="'+(w||0)+'"'+
    (op!=null?' opacity="'+op+'"':'')+'/>'; }
  function ell(x,y,rx,ry,fill,stroke,w){ return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+
    '" fill="'+(fill||'none')+'" stroke="'+(stroke||'none')+'" stroke-width="'+(w||0)+'"/>'; }
  function rect(x,y,w,h,r,fill,stroke,sw){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+
    '" rx="'+(r||0)+'" fill="'+(fill||'none')+'" stroke="'+(stroke||'none')+
    '" stroke-width="'+(sw||0)+'"/>'; }
  function P(d,stroke,w,fill,extra){ return '<path d="'+d+'" stroke="'+(stroke||'none')+
    '" stroke-width="'+(w||2)+'" fill="'+(fill||'none')+
    '" stroke-linecap="round" stroke-linejoin="round" '+(extra||'')+'/>'; }
  function poly(p,fill){ return '<polygon points="'+p+'" fill="'+fill+'"/>'; }
  function G(x,y,s,inner,flip){ return '<g transform="translate('+x+' '+y+') scale('+
    ((flip?-1:1)*s)+' '+s+')">'+inner+'</g>'; }
  function arrow(x1,y1,x2,y2,color,w){ var a=Math.atan2(y2-y1,x2-x1), L=10;
    return ln(x1,y1,x2,y2,color,w||3)+poly(x2+','+y2+' '+
      (x2-L*Math.cos(a-.46)).toFixed(1)+','+(y2-L*Math.sin(a-.46)).toFixed(1)+' '+
      (x2-L*Math.cos(a+.46)).toFixed(1)+','+(y2-L*Math.sin(a+.46)).toFixed(1),color); }
  function pill(cx,cy,s,fill,ink,size){ size=size||13;
    var w=s.length*size*0.60+20;
    return rect(cx-w/2,cy-13,w,26,13,fill,'none',0)+
      T(cx,cy+5,s,{size:size,fill:ink||C.dark,weight:850}); }
  function dots(list,r,fill,op){ var s='',i;
    for(i=0;i<list.length;i++) s+=circ(list[i][0],list[i][1],r,fill,'none',0,op); return s; }
  /* Leader line from a structure to a side label. */
  function lab(x1,y1,x2,y2,s,anchor,fill,sub){
    return ln(x1,y1,x2,y2,C.line,1.8)+circ(x1,y1,3,C.cream)+
      T(x2+(anchor==='end'?-6:6),y2+(sub?0:5),s,{size:13.5,anchor:anchor,fill:fill||C.cream,weight:850})+
      (sub?T(x2+(anchor==='end'?-6:6),y2+17,sub,{size:12,anchor:anchor,fill:C.muted,weight:650}):''); }
  /* Realistic paint system (Dec 11 2026 picture rule). The drawings
     keep their anatomical landmarks, proportions, IDs and blank /
     labelled logic; this layer removes the flat clip-art look. Every
     filled shape is repainted with its own light-to-shadow gradient
     (radial volume for organs, cells and equipment, a gentler linear
     fall-off for paper), thick tubes such as vessels, bronchi, gut and
     bone gain a soft contact shadow under them and a cylindrical sheen
     along them, and a fine grain plus vignette finish the plate the way
     a printed textbook figure looks. Colours are muted toward natural
     tissue and material tones. Text is never repainted, so labels stay
     crisp, and nothing here adds text, so blank versions stay blank.
     Honest limit: original SVG illustration, not photographs. */
  function rgb(h){ return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]; }
  function hex(c){ return '#'+c.map(function(v){ v=Math.max(0,Math.min(255,Math.round(v)));
    return (v<16?'0':'')+v.toString(16); }).join(''); }
  function tone(h,f){ var c=rgb(h), g=(c[0]+c[1]+c[2])/3;
    return hex(c.map(function(v){ var m=v+(g-v)*0.14;   /* mute toward natural */
      return f>=1 ? m+(255-m)*(f-1) : m*f; })); }
  function paint(s){
    var used={}, defs='';
    s=s.replace(/<(path|circle|ellipse|rect|polygon)\b[^>]*>/g,function(tag){
      var fm=tag.match(/fill="(#[0-9a-fA-F]{6})"/), out=tag;
      if(fm && fm[1].toLowerCase()!=='#2a0b16'){
        var h=fm[1].toLowerCase(), flat=/^<rect/.test(tag), id='thg'+h.slice(1)+(flat?'r':'');
        if(!used[id]){ used[id]=1; var c=rgb(h), light=flat||(c[0]+c[1]+c[2])/3>195;
          defs+= light
            ? '<linearGradient id="'+id+'" x1="0" y1="0" x2="0.35" y2="1">'+
              '<stop offset="0" stop-color="'+tone(h,1.10)+'"/><stop offset=".55" stop-color="'+tone(h,1)+'"/>'+
              '<stop offset="1" stop-color="'+tone(h,0.82)+'"/></linearGradient>'
            : '<radialGradient id="'+id+'" cx=".32" cy=".24" r=".95">'+
              '<stop offset="0" stop-color="'+tone(h,1.38)+'"/><stop offset=".45" stop-color="'+tone(h,1.05)+'"/>'+
              '<stop offset=".78" stop-color="'+tone(h,0.88)+'"/><stop offset="1" stop-color="'+tone(h,0.62)+'"/></radialGradient>'; }
        out=out.replace(fm[0],'fill="url(#'+id+')"'); }
      /* cylindrical volume for thick stroked tubes and bones */
      var sm=tag.match(/stroke="(#[0-9a-fA-F]{6})"/), wm=tag.match(/stroke-width="([0-9.]+)"/);
      if(sm && wm && parseFloat(wm[1])>=6 && /fill="none"/.test(tag)){
        var w=parseFloat(wm[1]);
        var shadow=tag.replace(sm[0],'stroke="rgba(10,4,6,.42)"')
                      .replace(wm[0],'stroke-width="'+(w+3.2)+'"');
        var sheen=tag.replace(sm[0],'stroke="rgba(255,244,226,.20)"')
                     .replace(wm[0],'stroke-width="'+Math.max(1.6,w*0.34)+'"');
        var core=out.replace(sm[0],'stroke="'+tone(sm[1].toLowerCase(),0.94)+'"');
        return shadow+core+sheen; }
      return out; });
    var finish='<defs>'+defs+
      '<radialGradient id="th-vig" cx=".5" cy=".42" r=".78"><stop offset=".62" stop-color="rgba(0,0,0,0)"/>'+
      '<stop offset="1" stop-color="rgba(8,2,5,.38)"/></radialGradient>'+
      '<filter id="th-grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/>'+
      '<feColorMatrix type="saturate" values="0"/></filter></defs>';
    s=s.replace(/<svg[^>]*>/,function(m){ return m+finish; });
    return s+'<rect width="520" height="360" fill="url(#th-vig)" pointer-events="none"/>'+
      '<rect width="520" height="360" filter="url(#th-grain)" opacity=".05" pointer-events="none"/>';
  }
  /* Neutral studio plate: deep backdrop lit from the upper left, a
     soft ground shadow. No ribbons, arches or decorative clip-art. */
  function open(){ return '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+
      '<defs><radialGradient id="th-bg" cx=".36" cy=".26" r="1.05">'+
      '<stop offset="0" stop-color="#4a2230"/><stop offset=".55" stop-color="#33121f"/>'+
      '<stop offset="1" stop-color="#1d0710"/></radialGradient></defs>'+
      '<rect width="520" height="360" rx="14" fill="url(#th-bg)"/>'+
      ell(260,338,196,15,'rgba(0,0,0,.30)'); }
  function close(s){ return paint(s)+'</svg>'; }
  /* A sheet of exam paper with punched holes and a coral margin. */
  function paper(x,y,w,h){ var s=rect(x+5,y+7,w,h,10,'rgba(0,0,0,.28)','none',0)+
      rect(x,y,w,h,10,C.paper,C.paper2,1.5)+ln(x+34,y+10,x+34,y+h-10,'rgba(223,91,80,.4)',2), i;
    for(i=0;i<3;i++) s+=circ(x+17,y+h*(0.18+0.32*i),6,C.bg,C.paper2,1.5);
    return s; }
  function ruled(x,y,w,n,gap,color){ var s='',i;
    for(i=0;i<n;i++) s+=ln(x,y+i*gap,x+w-(i%3===2?34:0),y+i*gap,color||'rgba(56,21,34,.32)',4);
    return s; }
  function card(x,y,w,h,accent){ return rect(x,y,w,h,16,C.card,C.line,1.5)+
    (accent?rect(x,y+13,6,h-26,3,accent,'none',0):''); }
  function bookI(cx,cy,w,h,cover){ /* open book, spine at cx */
    var l=cx-w/2, r=cx+w/2, t=cy-h/2, b=cy+h/2;
    return P('M'+cx+' '+(t+12)+' C'+(cx-w*0.2)+' '+t+' '+(l+18)+' '+t+' '+l+' '+(t+8)+
        ' L'+l+' '+(b-4)+' C'+(l+24)+' '+(b-14)+' '+(cx-w*0.18)+' '+(b-12)+' '+cx+' '+b+
        ' C'+(cx+w*0.18)+' '+(b-12)+' '+(r-24)+' '+(b-14)+' '+r+' '+(b-4)+
        ' L'+r+' '+(t+8)+' C'+(r-18)+' '+t+' '+(cx+w*0.2)+' '+t+' '+cx+' '+(t+12)+' Z',
        'none',0,cover||C.coralDeep)+
      P('M'+cx+' '+(t+16)+' C'+(cx-w*0.2)+' '+(t+6)+' '+(l+26)+' '+(t+6)+' '+(l+10)+' '+(t+13)+
        ' L'+(l+10)+' '+(b-12)+' C'+(l+32)+' '+(b-20)+' '+(cx-w*0.17)+' '+(b-18)+' '+cx+' '+(b-7)+' Z',
        'none',0,C.paper)+
      P('M'+cx+' '+(t+16)+' C'+(cx+w*0.2)+' '+(t+6)+' '+(r-26)+' '+(t+6)+' '+(r-10)+' '+(t+13)+
        ' L'+(r-10)+' '+(b-12)+' C'+(r-32)+' '+(b-20)+' '+(cx+w*0.17)+' '+(b-18)+' '+cx+' '+(b-7)+' Z',
        'none',0,C.cream)+
      ln(cx,t+16,cx,b-7,'rgba(56,21,34,.25)',2.5); }
  function pencilI(x,y,ang){ /* hexagonal pencil: facets, ferrule, eraser, wood cone, graphite */
    return '<g transform="translate('+x+' '+y+') rotate('+ang+')">'+
    rect(-60,-3,132,5,2.5,'rgba(0,0,0,.25)','none',0)+
    rect(-46,-7,88,5,1,'#7db8d8','none',0)+rect(-46,-2,88,5,1,'#4d8fb8','none',0)+
    rect(-46,3,88,4,1,'#2f5f7e','none',0)+
    rect(-58,-7,12,14,2,'#b8bcc0','none',0)+ln(-54,-7,-54,7,'rgba(30,30,34,.45)',1.6)+ln(-50,-7,-50,7,'rgba(30,30,34,.45)',1.6)+
    rect(-70,-6.5,12,13,3,'#c98a8a','none',0)+
    poly('42,-7 66,-1.4 66,1.4 42,7','#dcbd96')+
    P('M44 -4 L62 -1 M44 3 L60 1','rgba(120,82,48,.55)',1.3,'none')+
    poly('60,-2.2 72,0 60,2.2','#33363b')+'</g>'; }
  function personI(fill){ return ell(0,-132,15,19,C.paper2)+
    P('M-15 -138 C-14 -154 14 -154 15 -138 C8 -146 -8 -146 -15 -138 Z','none',0,'#24101a')+
    P('M-13 -108 C-30 -104 -38 -94 -40 -76 L-46 6 C-47 16 -34 18 -32 8 L-26 -34 L-24 34 '+
      'L-20 138 C-19 150 -5 150 -4 138 L0 48 L4 138 C5 150 19 150 20 138 L24 34 L26 -34 '+
      'L32 8 C34 18 47 16 46 6 L40 -76 C38 -94 30 -104 13 -108 C6 -102 -6 -102 -13 -108 Z',
      'none',0,fill); }

  var diagrams = {};

  /* ================= reading and English ================= */
  diagrams.passage = {
    title:'Reading a passage',
    alt:'An open passage with three study cards: the main idea the whole passage supports, supporting details, and evidence you can point to in the text.',
    blankAlt:'Unlabeled open book with plain lines and empty cards.',
    caption:'Ask what the whole passage is mostly about, then check that the details actually support it. A true detail can still be too narrow to be the main idea.',
    svg:function(L){
      var s=open()+bookI(260,118,340,176);
      if(L) s+=rect(118,58,112,20,5,'rgba(143,224,189,.65)','none',0)+
        rect(292,104,96,18,5,'rgba(142,201,232,.6)','none',0)+
        rect(118,150,84,18,5,'rgba(255,138,115,.55)','none',0);
      s+=ruled(120,68,112,6,22)+ruled(290,68,112,6,22)+pencilI(428,208,32);
      var rows=[['Main idea','what it is mostly about',C.mint],
                ['Details','facts and examples',C.sky],
                ['Evidence','lines you can point to',C.coral]], i,x;
      for(i=0;i<3;i++){ x=24+i*164;
        s+=card(x,246,152,82,L?rows[i][2]:C.line);
        s+=L?T(x+76,282,rows[i][0],{size:16,fill:rows[i][2],weight:900})+
             T(x+76,306,rows[i][1],{size:12,fill:C.muted,weight:650})
            :dots([[x+56,287],[x+76,287],[x+96,287]],4,C.line); }
      return close(s);
    }
  };

  diagrams.inference = {
    title:'Making an inference',
    alt:'Clues in the text plus what you already know lead to an inference, a conclusion the passage supports but does not state outright.',
    blankAlt:'Unlabeled passage under a magnifying glass beside plain cards.',
    caption:'An inference must be earned by the text. If you cannot point to the clues that support it, it is a guess, however sensible it sounds.',
    svg:function(L){
      var s=open()+paper(36,52,216,256);
      if(L) s+=rect(86,96,128,19,5,'rgba(143,224,189,.7)','none',0)+
        rect(86,186,102,19,5,'rgba(142,201,232,.65)','none',0);
      s+=ruled(88,88,132,9,24)+
        circ(188,150,58,'rgba(142,201,232,.16)',C.sky,7)+
        P('M230 194 L282 252',C.coralDeep,15,'none')+
        P('M156 116 C166 104 184 100 198 104','rgba(248,237,216,.8)',5,'none');
      var rows=[['Text clues','words on the page',C.mint],
                ['What you know','sensible background',C.sky],
                ['Inference','supported, not stated',C.coral]], i,y;
      for(i=0;i<3;i++){ y=58+i*94;
        s+=card(306,y,190,76,L?rows[i][2]:C.line);
        if(L){ s+=T(401,y+34,rows[i][0],{size:16,fill:rows[i][2],weight:900})+
                 T(401,y+58,rows[i][1],{size:12,fill:C.muted,weight:650});
          if(i<2) s+=T(401,y+90,i===0?'+':'=',{size:20,weight:900}); }
        else s+=dots([[381,y+38],[401,y+38],[421,y+38]],4,C.line); }
      return close(s);
    }
  };

  diagrams['vocab-cards'] = {
    title:'Vocabulary from word parts and context',
    alt:'Three study cards for a prefix at the start, a root carrying the core meaning and a suffix at the end, checked against the sentence around the word.',
    blankAlt:'Unlabeled fanned study cards with plain lines.',
    caption:'Break the word apart, predict a meaning, then reread the sentence with your prediction in place. Context has the final say.',
    svg:function(L){
      var s=open();
      var cs=[{x:36,c:C.sky,n:'Prefix',d:'start: how much,',e:'where, when'},
              {x:188,c:C.mint,n:'Root',d:'the core',e:'meaning'},
              {x:340,c:C.coral,n:'Suffix',d:'end: what kind',e:'of word'}], i,c;
      for(i=0;i<3;i++){ c=cs[i];
        s+='<g transform="rotate('+((i-1)*4)+' '+(c.x+72)+' 150)">'+
          rect(c.x+4,66,144,196,12,'rgba(0,0,0,.3)','none',0)+
          rect(c.x,60,144,196,12,C.paper,C.paper2,1.5)+
          rect(c.x,60,144,16,8,L?c.c:C.paper2,'none',0);
        s+=L?T(c.x+72,126,c.n,{size:19,fill:C.ink,weight:900})+
             T(c.x+72,162,c.d,{size:12.5,fill:'#6b4350',weight:700})+
             T(c.x+72,182,c.e,{size:12.5,fill:'#6b4350',weight:700})+
             ruled(c.x+24,214,96,2,20)
            :ruled(c.x+24,116,96,5,26);
        s+='</g>'; }
      s+=L?pill(260,316,'then check the sentence around it',C.mint,C.dark,13.5)
          :pencilI(260,312,-6);
      return close(s);
    }
  };

  diagrams.grammar = {
    title:'Parts of a sentence',
    alt:'Sentence blocks labeled subject, verb and object, with a modifier placed next to the word it describes and agreement between subject and verb.',
    blankAlt:'Unlabeled sentence blocks on a sheet of paper.',
    caption:'Find the verb first, then ask who or what does it. Most exam errors hide in agreement, pronoun case and a modifier sitting next to the wrong word.',
    svg:function(L){
      var s=open()+paper(46,44,428,272);
      var b=[{x:96,w:104,c:C.sky,n:'Subject',d:'who or what'},
             {x:214,w:88,c:C.coral,n:'Verb',d:'action or being'},
             {x:316,w:104,c:C.mint,n:'Object',d:'receives it'}], i;
      for(i=0;i<3;i++){
        s+=rect(b[i].x,104,b[i].w,62,12,L?b[i].c:C.paper2,'none',0);
        s+=L?T(b[i].x+b[i].w/2,142,b[i].n,{size:17,fill:C.dark,weight:900})+
             T(b[i].x+b[i].w/2,192,b[i].d,{size:12.5,fill:'#6b4350',weight:750})+
             ln(b[i].x+b[i].w/2,170,b[i].x+b[i].w/2,180,'rgba(56,21,34,.4)',2)
            :dots([[b[i].x+b[i].w/2-18,135],[b[i].x+b[i].w/2,135],[b[i].x+b[i].w/2+18,135]],4,C.grey); }
      if(L) s+=P('M148 96 C180 72 226 72 252 96',C.coralDeep,3,'none')+
        T(200,70,'they must agree',{size:13,fill:C.coralDeep,weight:850})+
        rect(140,232,240,44,12,'rgba(56,21,34,.08)','rgba(56,21,34,.3)',2)+
        T(260,259,'Modifier: next to what it describes',{size:13.5,fill:C.ink,weight:850});
      else s+=ruled(104,238,312,2,26)+pencilI(396,292,18);
      return close(s);
    }
  };

  diagrams.punctuation = {
    title:'Punctuation marks',
    alt:'Six cards: period ends a sentence, comma separates, semicolon joins related complete thoughts, colon introduces, apostrophe shows possession or a contraction, and quotation marks hold exact words.',
    blankAlt:'Unlabeled paper with plain lines and empty cards.',
    caption:'A semicolon needs a complete thought on both sides. A comma alone between two complete thoughts is a comma splice.',
    svg:function(L){
      var s=open();
      var items=[['.','Period','ends it',C.sky],[',','Comma','separates',C.mint],
        [';','Semicolon','joins complete thoughts',C.coral],[':','Colon','introduces',C.mint],
        ["'",'Apostrophe','possession, contraction',C.coral],['“ ”','Quotes','exact words',C.sky]], i,x,y;
      for(i=0;i<6;i++){ x=22+(i%3)*164; y=34+Math.floor(i/3)*158;
        s+=rect(x,y,152,140,12,C.paper,C.paper2,1.5)+
           rect(x,y,152,12,6,L?items[i][3]:C.paper2,'none',0);
        s+=L?T(x+76,y+72,items[i][0],{size:46,fill:C.ink,weight:900})+
             T(x+76,y+104,items[i][1],{size:15.5,fill:C.ink,weight:900})+
             T(x+76,y+126,items[i][2],{size:11.5,fill:'#6b4350',weight:700})
            :ruled(x+24,y+52,104,3,26); }
      return close(s);
    }
  };

  /* ================= mathematics =================
     Cream exam paper, ink axes. Blank: no numbers, points, bars,
     shading or divisions. Labeled: generic part names only. */
  function axes(x,y,w,h){ return arrow(x,y,x+w,y,C.ink,3)+arrow(x,y,x,y-h,C.ink,3); }
  function gridPaper(x,y,w,h,step){ var s='',i;
    for(i=step;i<w;i+=step) s+=ln(x+i,y,x+i,y+h,'rgba(77,143,184,.22)',1.5);
    for(i=step;i<h;i+=step) s+=ln(x,y+i,x+w,y+i,'rgba(77,143,184,.22)',1.5);
    return s; }

  diagrams['number-line'] = {
    title:'The number line',
    alt:'A number line with zero in the middle, negative numbers to the left and smaller, positive numbers to the right and larger.',
    blankAlt:'Unlabeled line with plain ticks on exam paper.',
    caption:'Further right always means greater, so a negative number closer to zero is the larger of two negatives.',
    svg:function(L){
      var s=open()+paper(36,64,448,232), i,x;
      s+=arrow(84,188,452,188,C.ink,3.5)+arrow(452,188,84,188,C.ink,0.1);
      s+=poly('84,188 98,181 98,195',C.ink);
      for(i=0;i<=8;i++){ x=116+i*38;
        s+=ln(x,176,x,200,C.ink,i===4&&L?4:2.5); }
      if(L){
        s+=circ(268,188,8,C.coralDeep)+T(268,232,'0',{size:19,fill:C.coralDeep,weight:900})+
          T(172,140,'negative',{size:15,fill:C.skyDeep,weight:900})+
          T(372,140,'positive',{size:15,fill:C.mintDeep,weight:900})+
          arrow(238,256,128,256,C.skyDeep,3)+T(183,282,'smaller',{size:13,fill:'#6b4350',weight:800})+
          arrow(300,256,412,256,C.mintDeep,3)+T(356,282,'greater',{size:13,fill:'#6b4350',weight:800})+
          T(268,108,'equal steps, one unit each',{size:13,fill:'#6b4350',weight:750});
      } else s+=pencilI(380,262,14);
      return close(s);
    }
  };

  diagrams['fraction-bar'] = {
    title:'Parts of a fraction',
    alt:'A bar split into equal parts with some shaded: the numerator counts the parts you have and the denominator counts the equal parts in the whole.',
    blankAlt:'Unlabeled plain bar on exam paper.',
    caption:'The parts must be equal before a fraction means anything. A bigger denominator, with the same numerator, means smaller pieces.',
    svg:function(L){
      var s=open()+paper(46,54,428,252), i;
      s+=rect(104,158,320,58,8,C.cream,C.ink,3);
      if(L){
        for(i=0;i<4;i++) s+=rect(104+i*80,158,80,58,0,i<3?C.mint:C.cream,C.ink,2.5);
        s+=T(224,128,'Numerator',{size:17,fill:C.mintDeep,weight:900})+
          T(224,148,'parts you have',{size:12.5,fill:'#6b4350',weight:750})+
          P('M104 240 L104 252 L424 252 L424 240',C.coralDeep,3,'none')+
          T(264,278,'Denominator: equal parts in the whole',{size:14,fill:C.coralDeep,weight:900})+
          T(264,96,'one whole, cut into equal parts',{size:13,fill:'#6b4350',weight:750});
      } else s+=ruled(110,104,300,1,20)+pencilI(372,272,16);
      return close(s);
    }
  };

  diagrams['percent-grid'] = {
    title:'Percent means per hundred',
    alt:'A hundred-square grid with some squares shaded, showing a percent as parts out of one hundred, the same value as a fraction over one hundred or a decimal.',
    blankAlt:'Unlabeled empty hundred-square grid.',
    caption:'Percent, fraction and decimal are three costumes for one value. Moving between them is usually the whole question.',
    svg:function(L){
      var s=open()+paper(46,38,428,284), i,j;
      for(i=0;i<10;i++) for(j=0;j<10;j++)
        s+=rect(104+i*24,66+j*24,24,24,0,
          L&&(j*10+i<37)?(j<3?C.sky:C.mint):C.cream,'rgba(56,21,34,.45)',1.5);
      s+=rect(104,66,240,240,4,'none',C.ink,3);
      if(L) s+=T(410,112,'per',{size:16,fill:C.ink,weight:900})+
        T(410,136,'hundred',{size:16,fill:C.ink,weight:900})+
        T(410,182,'shaded squares',{size:12.5,fill:'#6b4350',weight:750})+
        T(410,202,'out of the whole',{size:12.5,fill:'#6b4350',weight:750})+
        T(410,248,'= fraction',{size:13.5,fill:C.skyDeep,weight:900})+
        T(410,272,'= decimal',{size:13.5,fill:C.mintDeep,weight:900});
      else s+=pencilI(412,190,72);
      return close(s);
    }
  };

  diagrams.coordinate = {
    title:'The coordinate plane',
    alt:'A coordinate plane with the horizontal x axis, vertical y axis, origin where they cross, four quadrants, and a point read across first, then up.',
    blankAlt:'Unlabeled grid with plain crossing axes.',
    caption:'Across before up, every time: the x value is written first. The signs of the pair tell you which quadrant you are in.',
    svg:function(L){
      var s=open()+paper(46,30,428,300);
      s+=gridPaper(130,52,288,256,32)+
        arrow(118,180,440,180,C.ink,3.5)+arrow(274,318,274,42,C.ink,3.5)+
        poly('118,180 132,173 132,187',C.ink)+poly('274,318 267,304 281,304',C.ink);
      if(L){
        s+=T(446,200,'x',{size:18,fill:C.ink,weight:900})+T(296,52,'y',{size:18,fill:C.ink,weight:900})+
          circ(274,180,6,C.coralDeep)+T(252,204,'origin',{size:12.5,fill:C.coralDeep,weight:900})+
          T(196,84,'II',{size:15,fill:C.grey,weight:900})+T(390,84,'I',{size:15,fill:C.grey,weight:900})+
          T(196,292,'III',{size:15,fill:C.grey,weight:900})+T(390,292,'IV',{size:15,fill:C.grey,weight:900})+
          ln(370,116,370,180,C.coralDeep,2.5,'5 5')+ln(274,116,370,116,C.coralDeep,2.5,'5 5')+
          circ(370,116,9,C.coral,C.coralDeep,3)+
          T(398,108,'( x , y )',{size:15,fill:C.ink,weight:900})+
          T(322,204,'across first',{size:12,fill:'#6b4350',weight:800})+
          T(392,152,'then up',{size:12,fill:'#6b4350',weight:800});
      }
      return close(s);
    }
  };

  diagrams['bar-graph'] = {
    title:'Reading a bar graph',
    alt:'A bar graph with a title, a value axis up the side, categories along the bottom and bars whose heights are read against the scale.',
    blankAlt:'Unlabeled axes with no bars.',
    caption:'Read the title and both axes before the bars, and check whether the scale starts at zero; a cropped scale exaggerates differences.',
    svg:function(L){
      var s=open()+paper(46,30,428,300), i;
      s+=gridPaper(132,78,300,208,26)+axes(132,286,312,220);
      if(L){
        var h=[96,158,70,184], c=[C.sky,C.mint,C.coral,C.skyDeep];
        for(i=0;i<4;i++) s+=rect(166+i*74,286-h[i],46,h[i],5,c[i],'none',0)+
          T(189+i*74,310,'ABCD'[i],{size:14,fill:C.ink,weight:900});
        s+=T(288,58,'Title: what was measured',{size:14,fill:C.ink,weight:900})+
          '<g transform="rotate(-90 104 182)">'+T(104,182,'value (check the scale)',{size:12.5,fill:'#6b4350',weight:850})+'</g>'+
          T(288,330,'categories',{size:12.5,fill:'#6b4350',weight:850})+
          ln(132,102,440,102,C.coralDeep,2,'5 5');
      } else s+=pencilI(392,110,20);
      return close(s);
    }
  };

  diagrams['line-graph'] = {
    title:'Reading a line graph',
    alt:'A line graph showing change over time: a rising stretch, a level stretch and a falling stretch, with time along the bottom.',
    blankAlt:'Unlabeled axes with no line.',
    caption:'Slope is the story: steep means fast change, flat means no change. A flat line high up is not zero, it is steady.',
    svg:function(L){
      var s=open()+paper(46,30,428,300);
      s+=gridPaper(132,78,300,208,26)+axes(132,286,312,220);
      if(L){
        s+=P('M152 262 L238 150 L322 150 L424 214',C.coralDeep,4.5,'none')+
          dots([[152,262],[238,150],[322,150],[424,214]],7,C.coral)+
          T(178,176,'rising',{size:13.5,fill:C.mintDeep,weight:900})+
          T(280,128,'level: no change',{size:13.5,fill:C.skyDeep,weight:900})+
          T(386,164,'falling',{size:13.5,fill:C.coralDeep,weight:900})+
          T(288,58,'change over time',{size:14,fill:C.ink,weight:900})+
          '<g transform="rotate(-90 104 182)">'+T(104,182,'measured value',{size:12.5,fill:'#6b4350',weight:850})+'</g>'+
          T(288,318,'time',{size:13,fill:'#6b4350',weight:850});
      } else s+=pencilI(392,110,20);
      return close(s);
    }
  };

  diagrams.triangle = {
    title:'Parts of a right triangle',
    alt:'A right triangle with the right angle marked, two legs, the hypotenuse opposite the right angle, a base and height, and angles that sum to a straight line.',
    blankAlt:'Unlabeled plain triangle.',
    caption:'The hypotenuse is always the longest side and always faces the right angle. Area is half the base times the height, because a triangle is half a rectangle.',
    svg:function(L){
      var s=open()+paper(46,36,428,288);
      if(!L) return close(s+P('M150 272 L392 272 L226 92 Z',C.ink,4,'rgba(142,201,232,.35)')+pencilI(404,110,24));
      s+=P('M150 272 L404 272 L150 96 Z',C.ink,4,'rgba(142,201,232,.35)')+
        P('M150 240 L182 240 L182 272',C.coralDeep,3.5,'none')+
        T(232,252,'right angle',{size:12.5,fill:C.coralDeep,weight:900})+
        '<g transform="rotate(-90 122 184)">'+T(122,184,'leg · height',{size:13.5,fill:C.skyDeep,weight:900})+'</g>'+
        T(292,300,'leg · base',{size:13.5,fill:C.mintDeep,weight:900})+
        '<g transform="rotate(35 292 168)">'+T(292,158,'hypotenuse · longest side',{size:13.5,fill:C.coralDeep,weight:900})+'</g>'+
        T(288,72,'the three angles sum to 180°',{size:13.5,fill:'#6b4350',weight:850});
      return close(s);
    }
  };

  diagrams.circle = {
    title:'Parts of a circle',
    alt:'A circle with its center, a radius to the edge, a diameter straight across through the center, and the circumference around the outside.',
    blankAlt:'Unlabeled plain circle.',
    caption:'A diameter is two radii. Circumference is the distance around, area is the space inside; exam questions love swapping which one they ask for.',
    svg:function(L){
      var s=open()+paper(46,30,428,300);
      s+=circ(268,180,116,'rgba(143,224,189,.3)',C.ink,4);
      if(L){
        s+=ln(152,180,384,180,C.skyDeep,3.5)+
          ln(268,180,350,98,C.coralDeep,4)+circ(268,180,7,C.ink)+
          T(268,208,'center',{size:12.5,fill:C.ink,weight:900})+
          '<g transform="rotate(-45 318 130)">'+T(318,120,'radius',{size:14,fill:C.coralDeep,weight:900})+'</g>'+
          T(268,166,'diameter = two radii',{size:13.5,fill:C.skyDeep,weight:900})+
          P('M196 84 C226 62 268 56 306 66',C.mintDeep,6,'none')+
          T(250,48,'circumference: around',{size:13.5,fill:C.mintDeep,weight:900})+
          T(268,326,'area: the space inside',{size:13,fill:'#6b4350',weight:850});
      } else s+=pencilI(420,86,28);
      return close(s);
    }
  };

  diagrams.conversions = {
    title:'Unit conversions',
    alt:'Four measuring cards, length, volume, mass and temperature, with the rule to write the conversion so the unit you do not want cancels.',
    blankAlt:'Unlabeled ruler, jug, scale and thermometer cards.',
    caption:'Set the fraction up so the unwanted unit cancels, then sanity-check the size: converting to a smaller unit should give a bigger number.',
    svg:function(L){
      var s=open(), i;
      var icons=[
        (function(){ var t=rect(-52,-13,104,26,4,C.paper2,C.ink,2),j;
          for(j=0;j<=10;j++) t+=ln(-52+j*10.4,-13,-52+j*10.4,j%5?-4:2,C.ink,2); return t; })(),
        P('M-14 -44 L14 -44 L14 -30 C28 -20 32 -6 32 10 L32 36 C32 45 24 48 14 48 L-14 48 C-24 48 -32 45 -32 36 L-32 10 C-32 -6 -28 -20 -14 -30 Z',
          'rgba(248,237,216,.85)',2.5,'rgba(248,237,216,.14)')+
        P('M-28 4 C-12 -3 12 11 28 4 L28 36 C28 42 20 44 12 44 L-12 44 C-20 44 -28 42 -28 36 Z','none',0,C.sky)+
        rect(-16,-54,32,11,4,C.coral,'none',0),
        ln(0,-48,0,34,C.cream,5)+ln(-46,-38,46,-38,C.cream,4)+circ(0,-50,8,C.mint)+
        P('M-46 -38 L-66 4 M-46 -38 L-26 4 M46 -38 L26 4 M46 -38 L66 4',C.muted,2.5,'none')+
        P('M-68 4 C-60 22 -32 22 -24 4 Z','none',0,C.mint)+P('M24 4 C32 22 60 22 68 4 Z','none',0,C.coral)+
        rect(-30,34,60,10,5,C.cream,'none',0),
        rect(-9,-52,18,82,9,C.cream,C.line,2)+rect(-4,-4,8,38,4,C.coralDeep,'none',0)+
        circ(0,40,15,C.coralDeep,C.line,2)+ln(14,-42,23,-42,C.muted,2.5)+
        ln(14,-24,23,-24,C.muted,2.5)+ln(14,-6,23,-6,C.muted,2.5)];
      var rows=[['Length','meters, inches, feet',C.sky],['Volume','liters, milliliters',C.mint],
                ['Mass','grams, kg, pounds',C.mint],['Temperature','Celsius, Fahrenheit',C.coral]];
      for(i=0;i<4;i++){ var x=26+(i%2)*242, y=26+Math.floor(i/2)*142;
        s+=card(x,y,226,128,L?rows[i][2]:C.line)+G(x+62,y+64,0.82,icons[i]);
        s+=L?T(x+122,y+58,rows[i][0],{size:16,anchor:'start',fill:rows[i][2],weight:900})+
             T(x+122,y+82,rows[i][1],{size:11.5,anchor:'start',fill:C.muted,weight:700})
            :dots([[x+150,y+64],[x+172,y+64],[x+194,y+64]],4,C.line); }
      if(L) s+=pill(260,328,'write it so the unwanted unit cancels',C.mint,C.dark,13);
      return close(s);
    }
  };

  diagrams['equation-balance'] = {
    title:'Keeping an equation balanced',
    alt:'A balance with an unknown on one pan and numbers on the other: whatever you do to one side of an equation you must do to the other.',
    blankAlt:'Unlabeled balance with plain pans.',
    caption:'Undo operations in reverse order, and check by putting your answer back into the original equation.',
    svg:function(L){
      var s=open();
      s+=circ(260,66,13,C.mint)+ln(260,66,260,282,C.cream,7)+
        ln(96,92,424,92,C.cream,6)+rect(196,282,128,14,7,C.cream,'none',0)+
        P('M260 282 L224 240 M260 282 L296 240',C.muted,4,'none');
      [110,410].forEach(function(x){
        s+=P('M'+x+' 92 L'+(x-52)+' 182 M'+x+' 92 L'+(x+52)+' 182 M'+x+' 92 L'+x+' 178',C.muted,3,'none')+
           P('M'+(x-60)+' 182 C'+(x-46)+' 218 '+(x+46)+' 218 '+(x+60)+' 182 Z','none',0,C.wine)+
           P('M'+(x-60)+' 182 C'+(x-46)+' 218 '+(x+46)+' 218 '+(x+60)+' 182',C.line,3,'none'); });
      if(L){
        s+=rect(76,128,68,52,10,C.sky,'none',0)+T(110,164,'x',{size:28,fill:C.dark,weight:900})+
          rect(364,140,40,40,8,C.coral,'none',0)+rect(412,148,34,32,8,C.mint,'none',0)+
          T(260,150,'=',{size:34,weight:900})+
          T(110,246,'unknown side',{size:13,fill:C.sky,weight:900})+
          T(410,246,'number side',{size:13,fill:C.coral,weight:900})+
          pill(260,326,'same operation on both sides',C.mint,C.dark,13.5);
      } else s+=rect(82,140,56,40,10,C.card2,'none',0)+rect(382,140,56,40,10,C.card2,'none',0);
      return close(s);
    }
  };

  /* ================= anatomy =================
     Textbook plates with real proportions and landmarks, shaded
     tissue tones, no gore. Blank keeps the structure in neutral
     wine tones; colour, flow and labels arrive only when labeled. */
  diagrams.heart = {
    title:'The heart and great vessels',
    alt:'Cutaway heart: vena cava into the right atrium, tricuspid valve, right ventricle, pulmonary artery to the lungs, pulmonary veins back to the left atrium, mitral valve, thick-walled left ventricle and the aorta arching to the body.',
    blankAlt:'Unlabeled cutaway heart in neutral tones.',
    caption:'The apex points down and to the person\u2019s left. The left ventricle wall is far thicker because it pumps against the whole body\u2019s resistance.',
    svg:function(L){
      var s=open();
      var deoxy=L?'#33506e':C.card2, oxy=L?'#7c2f36':C.card2,
          vIn=L?C.skyDeep:C.wine, vOut=L?C.coralDeep:C.wine, wall=L?C.flesh:'#7d4350';
      /* great vessels: vena cava, pulmonary trunk and branches,
         pulmonary veins, aortic arch with its three branches */
      s+=P('M196 26 L196 112',vIn,20,'none')+
        P('M244 118 C244 84 232 70 208 60 M244 92 C262 72 286 66 306 68',vIn,16,'none')+
        P('M316 116 C330 96 344 88 362 86 M322 138 C340 132 352 134 366 140',vOut,11,'none')+
        P('M282 118 C282 62 300 38 328 40 C358 42 366 74 362 128',vOut,19,'none')+
        P('M300 48 L296 24 M322 40 L322 16 M344 48 L352 26',vOut,8,'none');
      /* myocardium: broad base, apex down-left (viewer right) */
      var outline='M178 128 C178 98 214 88 262 94 C312 86 348 100 348 136 '+
        'C348 204 330 262 292 300 C278 314 264 314 248 302 C206 270 178 206 178 128 Z';
      s+='<defs><clipPath id="th-heart"><path d="'+outline+'"/></clipPath></defs>'+
        '<g clip-path="url(#th-heart)">'+rect(170,80,190,250,0,wall,'none',0)+
        /* chambers */
        P('M192 122 C192 104 224 98 246 106 L246 168 C222 176 192 168 192 122 Z','none',0,deoxy)+
        P('M272 106 C300 96 332 104 332 130 C332 166 300 178 272 168 Z','none',0,oxy)+
        P('M196 184 C222 176 240 178 248 186 C250 232 244 272 232 292 C210 262 196 226 196 184 Z','none',0,deoxy)+
        P('M268 186 C286 176 312 178 322 190 C322 240 310 278 288 298 C274 262 266 224 268 186 Z','none',0,oxy)+
        '</g>'+P(outline,'rgba(248,237,216,.55)',2.5,'none')+
        /* septum and valve leaflets with chordae */
        P('M258 100 C254 170 256 240 262 306','rgba(42,11,22,.45)',5,'none')+
        P('M204 170 L224 192 L244 170 M224 192 L218 228 M224 192 L236 224',C.cream,3,'none')+
        P('M282 170 L302 192 L322 168 M302 192 L296 230 M302 192 L312 226',C.cream,3,'none')+
        P('M232 104 L244 118 L256 104 M272 104 L282 118 L294 104',C.cream,2.8,'none');
      /* coronary arteries on the surface, trabeculae and papillary
         muscles inside, moist sheen on the myocardium */
      s+=P('M258 150 C250 190 254 240 266 292 M254 196 C238 206 226 220 220 238 M256 232 C272 240 284 254 290 272 M252 170 C236 174 222 184 212 198',
          L?'#a8453e':C.wine,3.4,'none')+
        P('M206 214 C218 206 232 210 240 220 M204 246 C218 238 234 242 242 252 M282 214 C296 206 310 210 318 220 M280 250 C294 242 308 246 314 256',
          'rgba(248,220,200,.35)',2.6,'none')+
        P('M214 262 C218 240 222 224 224 206 C228 224 230 244 230 264 Z','none',0,wall)+
        P('M292 266 C296 242 300 224 302 206 C307 226 308 248 307 268 Z','none',0,wall)+
        P('M192 128 C188 180 196 240 222 284','rgba(255,230,210,.20)',10,'none');
      if(L){
        s+=arrow(196,40,196,84,C.sky,3.5)+arrow(236,84,216,64,C.sky,3.5)+
          arrow(348,90,326,106,C.coral,3.5)+arrow(362,110,362,140,C.coral,3.5)+
          lab(190,52,150,44,'Vena cava','end',C.sky,'from the body')+
          lab(216,66,150,92,'Pulmonary artery','end',C.sky,'to the lungs')+
          lab(210,138,150,142,'Right atrium','end')+
          lab(212,178,150,186,'Tricuspid valve','end')+
          lab(218,240,150,238,'Right ventricle','end')+
          lab(340,46,378,36,'Aorta','start',C.coral,'to the body')+
          lab(352,92,382,96,'Pulmonary veins','start',C.coral,'from the lungs')+
          lab(314,140,382,146,'Left atrium','start')+
          lab(316,180,382,188,'Mitral valve','start')+
          lab(300,246,382,240,'Left ventricle','start',C.coral,'thickest wall')+
          lab(282,302,378,306,'Apex','start');
      }
      return close(s);
    }
  };

  diagrams.lungs = {
    title:'Lungs, airways and alveoli',
    alt:'Trachea dividing at the carina into main bronchi, three lobes on the right lung and two on the left with its cardiac notch, the diaphragm below, and a magnified cluster of alveoli wrapped in capillaries.',
    blankAlt:'Unlabeled trachea, lungs and diaphragm in neutral tones.',
    caption:'The right main bronchus is wider and more vertical, which is why inhaled objects usually land on the right. Gas exchange happens only in the alveoli.',
    svg:function(L){
      var s=open(), i;
      var lung=L?'#8a545e':C.card2, air=L?C.paper2:C.wine;
      /* diaphragm */
      s+=P('M56 318 C120 282 176 292 214 308 C252 292 308 282 372 318 L372 340 L56 340 Z',
          'none',0,L?'#8a4a52':C.card);
      /* lungs: right broader and shorter, left with cardiac notch */
      s+=P('M196 96 C168 74 122 70 96 94 C66 122 58 200 66 262 C70 300 92 316 132 314 '+
          'C176 312 196 296 198 250 L198 150 C198 126 202 108 196 96 Z','none',0,lung)+
        P('M236 96 C262 72 306 68 332 92 C360 118 368 196 360 258 C356 298 334 314 300 312 '+
          'C282 311 272 300 268 278 C262 246 236 240 234 208 L234 150 C234 126 230 108 236 96 Z','none',0,lung);
      if(L) s+=P('M70 168 C116 186 160 190 198 184 M74 240 C120 224 164 218 198 222',
          'rgba(42,11,22,.4)',3,'none')+
        P('M360 190 C316 208 274 214 236 210','rgba(42,11,22,.4)',3,'none');
      /* trachea with cartilage rings, carina, bronchi and branches */
      s+=rect(203,22,26,92,8,air,'none',0);
      for(i=0;i<6;i++) s+=ln(204,34+i*14,228,34+i*14,'rgba(42,11,22,.35)',3.5);
      s+=P('M216 110 C198 126 180 136 164 144 M216 110 C236 128 254 138 272 146',air,14,'none');
      /* Bronchial tree: generations of branching airways, narrower
         and paler toward the periphery, as in a real cast. */
      (function(){ function branch(x,y,ang,len,w,depth){
          var x2=x+Math.cos(ang)*len, y2=y+Math.sin(ang)*len;
          s+=ln(x,y,x2,y2,depth>2?air:'rgba(232,213,180,.55)',w);
          if(!depth) return;
          branch(x2,y2,ang-0.52,len*0.74,Math.max(1.4,w*0.68),depth-1);
          branch(x2,y2,ang+0.44,len*0.78,Math.max(1.4,w*0.68),depth-1); }
        branch(168,146,2.55,34,7,4); branch(168,148,1.85,38,7,4); branch(172,150,1.15,34,6,4);
        branch(268,148,0.55,34,7,4); branch(268,150,1.25,38,7,4); branch(264,152,1.95,30,6,4); })();
      s+=P('M84 120 C72 170 72 240 86 292','rgba(255,225,210,.22)',9,'none')+
        P('M348 118 C360 168 358 238 344 288','rgba(255,225,210,.18)',8,'none');
      if(L){
        /* alveoli inset */
        s+=circ(452,252,62,C.panel,C.mint,3)+ln(326,206,398,224,C.mint,2,'5 5');
        [[430,238,20],[468,228,17],[446,272,21],[480,266,15],[414,272,14]].forEach(function(a){
          s+=circ(a[0],a[1],a[2],'#5c2b3a',C.coral,2.5); });
        s+=P('M402 292 C430 268 420 240 452 232 C484 224 488 262 508 276',C.coralDeep,5,'none')+
          P('M408 306 C446 292 452 262 486 258',C.skyDeep,5,'none')+
          lab(206,44,164,32,'Trachea','end',C.cream,'cartilage rings')+
          T(62,82,'Main bronchus',{size:13,fill:C.cream,weight:900})+
          ln(92,88,168,138,C.line,1.8)+circ(168,138,3,C.cream)+
          T(128,206,'Right lung',{size:13.5,fill:C.cream,weight:900})+
          T(128,224,'three lobes',{size:11.5,fill:C.cream,weight:750})+
          lab(330,150,386,128,'Left lung','start',C.cream,'two lobes')+
          T(282,338,'cardiac notch',{size:11.5,fill:C.muted,weight:850})+
          ln(252,258,272,326,C.line,1.8)+circ(252,258,3,C.cream)+
          T(452,332,'alveoli + capillaries',{size:12,fill:C.mint,weight:850})+
          T(110,338,'diaphragm',{size:12.5,fill:C.muted,weight:850});
      }
      return close(s);
    }
  };

  diagrams['brain-neuron'] = {
    title:'Brain and neuron',
    alt:'Side view of the brain with cerebrum, cerebellum and brainstem beside a neuron: dendrites, cell body, myelin-sheathed axon with nodes, and axon terminals at a synapse.',
    blankAlt:'Unlabeled brain and nerve cell shapes.',
    caption:'Signals run one way along a neuron, dendrites to terminals. Myelin insulates the axon so the signal can jump node to node.',
    svg:function(L){
      var s=open();
      var brain=L?'#c98a80':C.card2, cell=L?C.sky:C.wine;
      /* cerebrum (frontal pole left, occipital right), cerebellum
         tucked beneath it, brainstem continuing to the cord */
      s+=P('M44 142 C30 98 52 56 100 42 C150 28 214 38 240 74 C258 100 254 140 230 162 '+
          'C214 176 196 178 182 172 C176 192 150 202 122 198 C84 193 54 176 44 142 Z','none',0,brain)+
        P('M66 84 C84 70 108 78 104 96 C100 112 80 114 76 100 M138 62 C160 52 182 64 176 82 '+
          'C170 98 148 98 146 82 M202 86 C222 82 236 98 228 114 C220 128 202 122 202 106 '+
          'M72 140 C92 128 116 138 112 156 C108 172 86 172 82 156 M150 134 C172 124 194 136 188 154 '+
          'C182 170 158 168 156 152 M114 106 C134 96 154 106 150 122 M58 168 C96 182 150 184 184 174',
          'rgba(42,11,22,.42)',3.5,'none')+
        P('M178 176 C206 162 246 170 252 194 C257 218 228 236 196 230 C168 225 156 190 178 176 Z','none',0,brain)+
        P('M168 188 C196 178 228 180 250 190 M168 206 C196 196 228 198 248 206 M182 222 C204 214 228 216 242 220',
          'rgba(42,11,22,.42)',3,'none')+
        P('M158 178 C174 206 182 246 180 300 L150 300 C146 254 140 212 128 190 Z','none',0,brain)+
        ell(158,198,19,13,brain);
      /* dense gyri and sulci across the cortex, lateral fissure */
      (function(){ var rows=[[58,66],[52,92],[50,118],[56,144],[72,168]], r,c;
        for(r=0;r<rows.length;r++) for(c=0;c<5;c++){
          var x=rows[r][0]+c*38+(r%2)*14, y=rows[r][1];
          if(x>232) continue;
          s+=P('M'+x+' '+y+' C'+(x+10)+' '+(y-11)+' '+(x+26)+' '+(y-9)+' '+(x+28)+' '+y+
               ' C'+(x+30)+' '+(y+10)+' '+(x+14)+' '+(y+13)+' '+(x+8)+' '+(y+6),'rgba(70,30,34,.5)',2.6,'none')+
             P('M'+(x+4)+' '+(y-4)+' C'+(x+12)+' '+(y-11)+' '+(x+22)+' '+(y-10)+' '+(x+26)+' '+(y-4),'rgba(255,230,215,.35)',2.2,'none'); }
        s+=P('M62 156 C110 140 168 138 216 150','rgba(50,18,24,.65)',4,'none'); })();
      /* neuron */
      s+=P('M342 92 C322 74 306 70 288 74 M344 84 C336 60 322 48 304 42 M352 80 C354 54 364 40 380 32 '+
          'M362 88 C378 70 394 64 412 68 M340 104 C318 104 304 112 294 126 M366 104 C386 108 398 118 404 132',
          cell,5,'none')+
        circ(353,96,24,cell)+circ(353,96,10,L?C.coralDeep:C.card2)+
        P('M362 118 C380 158 398 196 428 232',cell,5,'none');
      [[374,146],[392,182],[412,216]].forEach(function(p,i){
        s+='<g transform="translate('+p[0]+' '+p[1]+') rotate('+(38+i*4)+')">'+
           rect(-11,-20,22,40,11,L?C.paper2:C.card2,'rgba(42,11,22,.3)',2)+'</g>'; });
      s+=P('M428 232 C442 246 444 262 438 278 M428 232 C450 240 464 254 468 272 M428 232 C424 252 412 266 398 274',
          cell,4.5,'none')+
        dots([[438,282],[470,278],[394,280]],7,L?C.mint:C.wine);
      if(L) s+=lab(120,60,92,34,'Cerebrum','end')+
        lab(238,214,272,252,'Cerebellum','start')+
        lab(162,272,122,306,'Brainstem','end',C.cream,'to spinal cord')+
        lab(306,52,286,30,'Dendrites','end',C.sky)+
        lab(366,84,408,48,'Cell body','start',C.sky,'nucleus')+
        lab(398,182,438,168,'Myelin','start',C.cream,'sheath')+
        lab(424,232,456,222,'Axon','start',C.sky)+
        T(436,316,'terminals to synapse',{size:12.5,fill:C.mint,weight:900});
      return close(s);
    }
  };

  diagrams.skeleton = {
    title:'The skeleton',
    alt:'Front skeleton with skull, clavicles, rib cage and sternum, spine, pelvis, humerus, radius and ulna, femur, patella, tibia and fibula.',
    blankAlt:'Unlabeled front skeleton.',
    caption:'Long bones grow at their ends, flat bones protect, and red marrow inside many bones makes blood cells. The femur is the longest and strongest.',
    svg:function(L){
      /* Redrawn at adult proportion: about seven and a half heads
         tall, small cranium, long femora angled to knees under the
         hips, rib cage wider than the pelvis, hands at mid-thigh. */
      var s=open(), i, b=C.bone, sh='rgba(90,70,50,.45)';
      function bone(x1,y1,x2,y2,w){ /* shaft with flared ends and shade */
        return ln(x1+2,y1+2,x2+2,y2+2,'rgba(0,0,0,.35)',w+2)+ln(x1,y1,x2,y2,b,w)+
          ell(x1,y1,w*0.95,w*0.8,b)+ell(x2,y2,w*1.05,w*0.85,b)+
          ln(x1-w*0.18,y1,x2-w*0.18,y2,'rgba(255,252,240,.65)',Math.max(1.4,w*0.3)); }
      /* skull: cranium, brow, orbits, nasal aperture, maxilla, mandible */
      s+=P('M260 6 C274 6 282 16 281 30 C280 38 277 41 276 46 L244 46 C243 41 240 38 239 30 C238 16 246 6 260 6 Z','none',0,b)+
        P('M243 20 C250 14 270 14 277 20','rgba(90,70,50,.35)',1.6,'none')+
        ell(251,34,5,6,'#241118')+ell(269,34,5,6,'#241118')+
        poly('260,36 256,47 264,47','#241118')+
        P('M247 47h26l-2 6h-22z','none',0,b)+
        P('M246 54 C246 66 252 71 260 71 C268 71 274 66 274 54 L268 58 C264 61 256 61 252 58 Z','none',0,b);
      for(i=0;i<6;i++) s+=ln(250+i*4,47,250+i*4,53,sh,1.2);
      /* cervical spine, then vertebrae to sacrum */
      for(i=0;i<3;i++) s+=rect(255,73+i*5,10,3.6,1.8,b,'none',0);
      for(i=0;i<13;i++) s+=rect(253,89+i*6.4,14,4.6,2,b,'none',0)+ln(253,91+i*6.4,247,94+i*6.4,b,2.4)+ln(267,91+i*6.4,273,94+i*6.4,b,2.4);
      /* clavicles, scapulae, sternum with manubrium and xiphoid */
      s+=P('M258 90 C240 84 222 85 208 92 M262 90 C280 84 298 85 312 92',b,4.5,'none')+
        P('M212 94 C204 104 204 122 212 134 C218 120 218 104 212 94 Z','none',0,'rgba(239,224,196,.55)')+
        P('M308 94 C316 104 316 122 308 134 C302 120 302 104 308 94 Z','none',0,'rgba(239,224,196,.55)')+
        P('M252 88h16l-2 10h-12z','none',0,b)+rect(255,98,10,34,4,b,'none',0)+poly('256,132 264,132 260,142',b);
      /* twelve rib pairs: true ribs to sternum, floating below */
      for(i=0;i<9;i++){ var y=94+i*7.5, w=34+Math.sin(Math.min(1,i/6)*Math.PI*0.72)*26-(i>6?(i-6)*5:0);
        [-1,1].forEach(function(d){
          s+=P('M'+(260+d*6)+' '+y+' C'+(260+d*w*0.55)+' '+(y-4)+' '+(260+d*w)+' '+(y+2)+' '+(260+d*(w-3))+' '+(y+14)+
            (i<7?' C'+(260+d*(w-12))+' '+(y+22)+' '+(260+d*18)+' '+(y+24)+' '+(260+d*7)+' '+(y+20):''),b,i<7?3.6:3,'none'); }); }
      /* arms hanging clear: humerus, radius/ulna, carpals, fingers */
      [-1,1].forEach(function(d){
        s+=bone(260+d*54,96,260+d*64,150,7.5)+
           bone(260+d*61,157,260+d*66,204,4.6)+bone(260+d*69,157,260+d*74,202,4.2)+
           ell(260+d*70,210,8,6,b);
        for(i=0;i<5;i++){ var fx=260+d*(62+i*4.2);
          s+=ln(fx,214,fx+d*(i-2)*1.6,228+(i===2?6:i===0||i===4?-4:2),b,2.6); }
      });
      /* pelvis: iliac crests, sacrum, acetabula, pubic arch */
      s+=P('M260 176 C244 166 222 166 214 178 C208 188 214 198 226 202 C218 210 222 222 236 224 C248 226 254 218 260 210 '+
          'C266 218 272 226 284 224 C298 222 302 210 294 202 C306 198 312 188 306 178 C298 166 276 166 260 176 Z','none',0,b)+
        P('M220 176 C234 170 248 172 256 178 M300 176 C286 170 272 172 264 178',sh,2,'none')+
        ell(240,206,7,9,'#241118')+ell(280,206,7,9,'#241118')+
        poly('250,172 270,172 260,202','rgba(90,70,50,.4)');
      /* legs: femoral head and neck, shaft to condyles, patella,
         tibia with crest, fibula, tarsals and toes */
      [-1,1].forEach(function(d){
        s+=circ(260+d*30,202,8,b)+bone(260+d*36,210,260+d*22,268,9)+
           ell(260+d*22,274,7,8,b)+bone(260+d*20,282,260+d*20,334,7)+
           bone(260+d*29,286,260+d*28,332,3.4)+
           ell(260+d*22,340,9,5,b)+P('M'+(260+d*16)+' 344 L'+(260+d*40)+' 347',b,4.5,'none');
        for(i=0;i<4;i++) s+=ln(260+d*(36+i*2),346,260+d*(42+i*2.4),348,b,2.2);
      });
      if(L) s+=lab(242,26,192,26,'Skull','end')+
        lab(220,88,172,76,'Clavicle','end')+
        lab(206,128,164,126,'Ribs','end',C.cream,'protect heart, lungs')+
        lab(192,182,152,186,'Radius + ulna','end')+
        lab(226,194,172,232,'Pelvis','end')+
        lab(238,308,184,312,'Tibia + fibula','end')+
        lab(265,112,332,82,'Sternum','start')+
        lab(318,124,366,118,'Humerus','start')+
        lab(267,158,348,162,'Spine','start',C.cream,'vertebrae')+
        lab(288,240,348,234,'Femur','start',C.mint,'longest bone')+
        lab(288,274,348,282,'Patella','start');
      return close(s);
    }
  };

  diagrams.muscle = {
    title:'Muscle, fiber and sarcomere',
    alt:'A muscle belly with tendons, a bundle of fibers, and a magnified sarcomere where thin actin and thick myosin filaments slide past each other between Z lines.',
    blankAlt:'Unlabeled muscle and fiber shapes.',
    caption:'Muscles only pull, never push, so they work in opposing pairs. The filaments do not shorten; they slide, and the sarcomere gets shorter.',
    svg:function(L){
      var s=open(), i;
      var m=L?'#b95c58':C.card2;
      /* fusiform muscle on bone, tendons both ends */
      s+=ln(52,64,52,300,C.bone,15)+circ(52,58,14,C.bone)+circ(52,306,13,C.bone)+
        P('M58 84 C86 96 100 116 104 150 C108 196 96 238 66 268',C.paper2,7,'none')+
        P('M92 96 C132 108 150 146 148 190 C146 232 122 262 92 274 C72 240 66 196 70 156 '+
          'C73 126 80 106 92 96 Z','none',0,m);
      for(i=0;i<5;i++) s+=P('M'+(82+i*14)+' 112 C'+(92+i*13)+' 160 '+(92+i*13)+' 216 '+(84+i*12)+' 258',
        'rgba(42,11,22,.35)',3,'none');
      /* fiber bundle */
      for(i=0;i<5;i++) s+=rect(196,72+i*22,150,15,7.5,i%2?m:(L?'#a04a50':C.card),'rgba(42,11,22,.3)',1.5);
      for(i=0;i<12;i++) s+=ln(206+i*12,70,206+i*12,184,'rgba(248,237,216,.18)',2.5);
      /* sarcomere */
      s+=card(186,212,308,118,L?C.mint:C.line);
      [216,464].forEach(function(x){ s+=ln(x,236,x,306,C.cream,5); });
      for(i=0;i<5;i++){ var y=246+i*13;
        s+=ln(216,y,312,y,L?C.sky:C.wine,3.5)+ln(464,y,368,y,L?C.sky:C.wine,3.5); }
      for(i=0;i<4;i++){ var y2=252+i*13;
        s+=ln(288,y2,392,y2,L?C.coral:C.wine,7);
        for(var j=0;j<6;j++) s+=ln(300+j*16,y2,306+j*16,y2-7,L?C.coral:C.wine,2.5); }
      if(L) s+=T(104,60,'Muscle',{size:15,fill:C.coral,weight:900})+
        T(116,322,'tendons to bone',{size:12,fill:C.muted,weight:800})+
        T(271,52,'Fiber bundle',{size:14,fill:C.cream,weight:900})+
        T(420,110,'striations',{size:12,fill:C.muted,weight:800})+
        ln(350,116,384,112,C.line,2)+
        T(340,232,'Sarcomere',{size:13.5,fill:C.mint,weight:900})+
        T(216,326,'Z line',{size:11.5,fill:C.muted,weight:850})+
        T(272,326,'actin (thin)',{size:11.5,fill:C.sky,weight:850})+
        T(386,326,'myosin (thick)',{size:11.5,fill:C.coral,weight:850})+
        arrow(150,150,190,130,C.mint,3)+arrow(300,190,320,208,C.mint,3);
      return close(s);
    }
  };

  diagrams.digestive = {
    title:'The digestive tract',
    alt:'Mouth and esophagus, liver with gallbladder, stomach, pancreas, coiled small intestine framed by the large intestine, and rectum.',
    blankAlt:'Unlabeled digestive organs in neutral tones.',
    caption:'Most digestion and nearly all absorption happen in the small intestine. The large intestine mainly reclaims water and salts.',
    svg:function(L){
      /* Redrawn from the organs themselves: wedge liver under the
         diaphragm, J-shaped stomach with rugae, haustrated colon
         framing many true coils of small intestine. */
      var s=open(), i;
      var gut=L?'#b97064':C.card2, gut2=L?'#96606a':C.wine, dk='rgba(50,16,20,.45)';
      s+=P('M264 18 C260 48 260 78 266 104',gut,11,'none')+
        P('M252 20 C256 8 274 8 278 20 C274 32 256 32 252 20 Z','none',0,gut);
      /* colon: cecum, ascending, hepatic flexure, transverse sag,
         splenic flexure, descending, sigmoid, rectum, appendix */
      var colon='M198 322 L194 224 C193 200 204 188 226 190 C258 184 300 188 326 196 C344 200 348 214 346 236 L342 298 C340 318 322 322 306 330 C296 335 294 344 296 352';
      s+=P(colon,'rgba(0,0,0,.35)',30,'none')+P(colon,gut2,25,'none');
      for(i=0;i<26;i++){ var t=i/25, x,y,a;
        if(t<0.34){ x=196-t*6; y=318-t*380; a=0; }
        else if(t<0.66){ x=202+(t-0.34)*430; y=192+Math.sin((t-0.34)*9.8)*7; a=90; }
        else { x=346-(t-0.66)*12; y=220+(t-0.66)*260; a=0; }
        s+='<g transform="translate('+x.toFixed(0)+' '+y.toFixed(0)+') rotate('+a+')">'+ln(-11,0,11,0,dk,3)+'</g>'; }
      s+=P('M198 322 C186 334 176 338 166 336',gut2,6,'none');
      /* small intestine: continuous serpentine coils, two tones */
      for(i=0;i<7;i++){ var y=224+i*16, d=i%2?1:-1;
        s+=P('M222 '+y+' C240 '+(y-12*d)+' 254 '+(y+12*d)+' 272 '+y+' C290 '+(y-12*d)+' 304 '+(y+10*d)+' 322 '+(y-2),
          'rgba(0,0,0,.3)',15,'none')+
          P('M222 '+y+' C240 '+(y-12*d)+' 254 '+(y+12*d)+' 272 '+y+' C290 '+(y-12*d)+' 304 '+(y+10*d)+' 322 '+(y-2),
          i%2?gut:(L?'#c48272':C.card2),12,'none')+
          P('M226 '+(y-3)+' C244 '+(y-13*d-3)+' 258 '+(y+9*d)+' 274 '+(y-3),'rgba(255,230,210,.28)',3,'none'); }
      /* liver: large right lobe, tapering left, falciform line */
      s+=P('M178 128 C172 98 200 76 248 72 C292 69 330 80 344 96 C322 104 300 106 282 112 C258 120 246 140 222 144 C196 148 182 144 178 128 Z','none',0,L?'#7c3640':C.card2)+
        P('M186 104 C210 84 262 76 306 86','rgba(255,220,200,.30)',7,'none')+
        P('M268 74 C272 92 270 104 282 112',dk,3,'none')+
        P('M238 140 C232 152 234 166 244 170 C254 166 256 150 250 138 Z','none',0,L?'#4f7a62':C.wine)+
        P('M250 138 C262 132 272 132 282 138',L?'#4f7a62':C.wine,4,'none');
      /* stomach J with fundus, greater curvature, pylorus, rugae */
      s+=P('M286 100 C306 88 332 96 340 118 C348 142 338 172 314 184 C296 193 276 188 272 174 C269 162 280 156 286 146 C292 134 282 112 286 100 Z','none',0,gut)+
        P('M296 112 C312 106 326 116 326 134 M292 140 C306 134 322 142 320 158 M288 166 C300 160 314 164 312 176',dk,2.6,'none')+
        P('M272 174 C258 180 248 178 240 170',gut,10,'none');
      /* pancreas: head in duodenal C, body, tail */
      s+=P('M232 186 C252 174 292 174 318 186 C300 198 258 202 238 198 C228 196 226 192 232 186 Z','none',0,L?'#c9a06a':C.wine);
      for(i=0;i<9;i++) s+=circ(244+i*8,186+(i%3)*4,2.4,dk);
      if(L) s+=lab(258,66,196,54,'Esophagus','end')+
        lab(208,108,158,100,'Liver','end',C.coral,'bile, metabolism')+
        lab(238,160,158,166,'Gallbladder','end',C.mint)+
        lab(192,262,150,262,'Large intestine','end',C.cream,'reclaims water')+
        lab(176,334,142,332,'Appendix','end')+
        lab(336,126,386,114,'Stomach','start',C.coral,'acid, churning')+
        lab(306,190,386,184,'Pancreas','start',C.cream,'enzymes, insulin')+
        lab(316,266,386,258,'Small intestine','start',C.mint,'absorption')+
        lab(308,330,386,326,'Rectum','start');
      return close(s);
    }
  };

  diagrams.kidney = {
    title:'Kidney and nephron',
    alt:'A sectioned kidney with cortex, medullary pyramids, renal pelvis and ureter beside a nephron: glomerulus, proximal tubule, loop of Henle, distal tubule and collecting duct.',
    blankAlt:'Unlabeled kidney and nephron shapes.',
    caption:'The glomerulus filters under pressure; the tubule then takes back nearly everything the body wants to keep. What is left is urine.',
    svg:function(L){
      var s=open(), i;
      var k=L?'#9c4650':C.card2;
      /* sectioned kidney: cortex shell, pyramids, pelvis, ureter */
      s+=P('M168 210 C186 252 184 292 166 326',L?C.paper2:C.wine,10,'none')+
        P('M150 52 C96 40 56 84 56 146 C56 212 98 254 146 248 C182 244 194 216 182 190 '+
          'C172 168 150 168 150 148 C150 128 174 126 184 106 C194 86 182 58 150 52 Z','none',0,k)+
        P('M146 72 C104 64 76 98 76 146 C76 196 108 232 144 228 C168 225 176 206 168 188 '+
          'C160 170 140 168 140 148 C140 128 160 124 168 106 C176 88 168 76 146 72 Z',
          'none',0,L?'#7c3442':C.card);
      [[112,96,-24],[96,146,-90],[112,198,24],[146,84,18],[146,212,-18]].forEach(function(p){
        s+='<g transform="translate('+p[0]+' '+p[1]+') rotate('+p[2]+')">'+
           P('M0 -26 C14 -10 14 12 0 28 C-14 12 -14 -10 0 -26 Z','none',0,L?'#c97a6b':C.wine)+'</g>'; });
      s+=P('M150 116 C168 128 172 140 168 152 C172 168 166 186 150 196 C160 172 160 140 150 116 Z',
          'none',0,L?C.paper2:C.wine)+
        P('M182 128 C202 118 218 118 232 126 M184 162 C204 170 218 170 232 164',
          L?C.coralDeep:C.wine,8,'none');
      /* nephron */
      var tub=L?C.paper2:C.wine;
      s+=circ(322,82,30,C.panel,L?C.coral:C.line,3)+
        P('M302 70 C314 56 338 60 342 76 C346 92 330 104 314 98 C300 92 300 78 312 70 C326 61 340 74 332 88',
          L?C.coralDeep:C.line,5.5,'none')+
        P('M292 66 C268 54 254 56 242 46 M294 100 C270 112 256 110 244 120',L?C.coralDeep:C.wine,7,'none')+
        P('M350 92 C392 80 416 102 400 124 C386 144 360 136 352 162 C344 190 348 250 370 250 '+
          'C392 250 388 190 398 160 C406 136 430 130 456 136',tub,9,'none')+
        P('M462 70 L462 268',L?C.mint:C.wine,11,'none');
      if(L) s+=T(116,34,'Kidney, sectioned',{size:13.5,fill:C.coral,weight:900})+
        T(86,66,'cortex',{size:12,fill:C.cream,weight:900})+
        T(92,286,'pyramids (medulla)',{size:12,fill:C.cream,weight:900})+
        ln(104,210,96,272,C.line,1.8)+circ(104,210,3,C.cream)+
        T(206,316,'ureter',{size:12.5,fill:C.muted,weight:850})+
        pill(322,34,'Glomerulus filters',C.coral,C.dark,12.5)+
        T(402,54,'proximal',{size:11.5,fill:C.muted,weight:850})+
        T(402,70,'tubule',{size:11.5,fill:C.muted,weight:850})+
        T(368,282,'loop of Henle',{size:12,fill:C.cream,weight:900})+
        T(368,302,'concentrates urine',{size:11.5,fill:C.muted,weight:700})+
        '<g transform="rotate(-90 492 170)">'+T(492,170,'collecting duct',{size:12,fill:C.mint,weight:900})+'</g>'+
        arrow(462,226,462,262,C.mint,4)+T(462,292,'urine',{size:12,fill:C.mint,weight:900})+
        T(250,140,'blood in',{size:11.5,fill:C.coral,weight:850});
      return close(s);
    }
  };

  diagrams.endocrine = {
    title:'The endocrine glands',
    alt:'A body with the pituitary and hypothalamus in the head, thyroid and parathyroids in the neck, adrenals on the kidneys, pancreas, and gonads.',
    blankAlt:'Unlabeled body outline with plain gland shapes.',
    caption:'Hormones travel in blood and act slowly and widely, unlike nerves. The pituitary directs several other glands, and feedback loops keep levels in range.',
    svg:function(L){
      var s=open()+G(260,182,1.08,personI('rgba(248,237,216,.13)'));
      s+=G(260,182,1.08,P('M-13 -108 C-30 -104 -38 -94 -40 -76 L-46 6 C-47 16 -34 18 -32 8 L-26 -34 L-24 34 '+
        'L-20 138 C-19 150 -5 150 -4 138 L0 48 L4 138 C5 150 19 150 20 138 L24 34 L26 -34 '+
        'L32 8 C34 18 47 16 46 6 L40 -76 C38 -94 30 -104 13 -108','rgba(248,237,216,.4)',2,'none'));
      var g=L?C.coral:C.wine, g2=L?C.mint:C.wine, g3=L?C.sky:C.wine;
      s+=circ(260,52,8,g)+ /* pituitary */
        P('M252 78 C240 74 234 86 238 100 C242 112 252 114 255 104 C257 96 256 86 252 78 Z','none',0,g2)+
        P('M268 78 C280 74 286 86 282 100 C278 112 268 114 265 104 C263 96 264 86 268 78 Z','none',0,g2)+
        dots([[246,88],[274,88],[246,102],[274,102]],3.5,L?C.coralDeep:C.card2)+
        ell(260,132,13,8,g3)+ /* thymus */
        P('M222 158 C234 148 248 150 250 158 C240 164 228 164 222 158 Z','none',0,g)+
        P('M270 158 C282 148 296 150 298 158 C288 164 276 164 270 158 Z','none',0,g)+
        ell(234,182,12,18,L?'#9c4650':C.card2)+ell(286,182,12,18,L?'#9c4650':C.card2)+
        P('M234 204 C256 196 284 198 296 206 C282 216 250 218 234 212 Z','none',0,L?C.paper2:C.wine)+
        ell(244,232,10,7,g3)+ell(276,232,10,7,g3);
      if(L) s+=lab(254,52,196,44,'Pituitary','end',C.coral,'directs other glands')+
        lab(240,92,196,96,'Thyroid','end',C.mint,'metabolic rate')+
        lab(252,132,196,140,'Thymus','end',C.sky,'immune cells mature')+
        lab(228,206,188,214,'Pancreas','end',C.cream,'insulin, glucagon')+
        lab(292,156,340,150,'Adrenals','start',C.coral,'stress, salt, pressure')+
        lab(276,92,330,84,'Parathyroids','start',C.cream,'calcium')+
        lab(282,232,340,238,'Gonads','start',C.sky,'sex hormones')+
        pill(260,332,'hormones travel in the blood',C.mint,C.dark,12.5);
      return close(s);
    }
  };

  diagrams.blood = {
    title:'What is in blood',
    alt:'A vessel with biconcave red cells, a larger white cell with a lobed nucleus and small platelets, beside plasma, the liquid part carrying proteins and salts.',
    blankAlt:'Unlabeled vessel with plain cells.',
    caption:'Red cells have no nucleus, which leaves more room for hemoglobin. Platelets are cell fragments, not whole cells.',
    svg:function(L){
      var s=open();
      /* vessel wall in section */
      s+=P('M30 92 C150 64 360 64 490 96 L490 268 C360 300 150 300 30 272 Z','none',0,L?'#7c3442':C.card)+
        P('M30 116 C150 90 360 90 490 120 L490 244 C360 276 150 276 30 248 Z','none',0,L?'#5c2230':C.panel)+
        P('M30 92 C150 64 360 64 490 96 M30 272 C150 300 360 300 490 268','rgba(248,237,216,.35)',3,'none');
      function rbc(x,y,r,ang){ return '<g transform="translate('+x+' '+y+') rotate('+ang+')">'+
        ell(0,0,r,r*0.82,L?'#c94a4a':C.card2,'rgba(42,11,22,.4)',2)+
        ell(0,0,r*0.48,r*0.38,L?'#e07a6b':C.wine)+'</g>'; }
      s+=rbc(92,152,30,-14)+rbc(160,206,32,10)+rbc(238,146,29,22)+rbc(330,220,31,-8)+
        rbc(420,158,30,16)+rbc(458,226,26,-20)+rbc(76,230,25,6)+rbc(286,182,24,40);
      /* neutrophil: granules and lobed nucleus */
      s+=circ(372,150,38,L?C.cream:C.card2,'rgba(42,11,22,.35)',2.5)+
        dots([[348,132],[392,126],[400,168],[350,174],[376,182],[340,154]],3,L?C.coral:C.wine)+
        ell(356,142,13,10,L?'#6b4a7a':C.wine)+ell(382,136,12,10,L?'#6b4a7a':C.wine)+
        ell(384,164,12,9,L?'#6b4a7a':C.wine)+ln(366,140,372,138,L?'#6b4a7a':C.wine,4)+
        ln(382,146,383,156,L?'#6b4a7a':C.wine,4);
      s+=dots([[196,150],[214,238],[306,132],[140,252],[430,206],[252,246]],7,L?C.paper2:C.wine);
      if(L) s+=lab(150,196,196,322,'Red cells','end',C.coral,'hemoglobin, no nucleus')+
        lab(388,124,424,52,'White cell','start',C.cream,'defense')+
        lab(306,132,316,72,'Platelets','start',C.mint,'clotting')+
        T(136,48,'plasma: liquid, proteins, salts',{size:12.5,fill:C.sky,weight:900})+
        arrow(60,182,120,182,'rgba(248,237,216,.6)',3);
      return close(s);
    }
  };

  /* ================= biology ================= */
  diagrams.cell = {
    title:'Inside an animal cell',
    alt:'An animal cell with membrane, nucleus and nucleolus, mitochondria, rough and smooth endoplasmic reticulum, Golgi apparatus, ribosomes, lysosome and cytoplasm.',
    blankAlt:'Unlabeled cell with plain organelle shapes.',
    caption:'Animal cells have no cell wall and no chloroplasts. Mitochondria make most of the ATP, ribosomes build protein, the Golgi finishes and ships it.',
    svg:function(L){
      var s=open(), i;
      s+=P('M260 34 C352 34 412 96 408 180 C404 268 340 330 254 328 C168 326 110 266 112 182 '+
          'C114 96 172 34 260 34 Z','none',0,L?'#4a2333':C.card)+
        P('M260 34 C352 34 412 96 408 180 C404 268 340 330 254 328 C168 326 110 266 112 182 '+
          'C114 96 172 34 260 34 Z',L?C.mint:C.line,4,'none');
      /* nucleus */
      s+=circ(232,168,62,L?'#6b4a7a':C.card2,'rgba(248,237,216,.5)',3)+
        circ(232,168,54,'none','rgba(248,237,216,.3)',2)+
        P('M196 132 C214 118 240 126 238 144 C236 160 210 164 202 150 M246 196 C266 186 282 198 274 214 '+
          'C266 228 242 224 242 208 M192 196 C206 188 222 196 216 210','rgba(248,237,216,.45)',3.5,'none')+
        circ(240,172,20,L?'#4a2f5c':C.wine);
      /* rough ER around nucleus, ribosome dots */
      for(i=0;i<3;i++) s+=P('M'+(168-i*6)+' '+(236+i*13)+' C200 '+(262+i*12)+' 268 '+(264+i*12)+' 306 '+(240+i*11),
        L?C.sky:C.wine,6,'none');
      s+=dots([[190,252],[228,264],[268,262],[300,246],[206,276],[252,284],[292,272]],3.5,L?C.cream:C.line);
      function mito(x,y,ang){ return '<g transform="translate('+x+' '+y+') rotate('+ang+')">'+
        ell(0,0,40,18,L?'#c95f4e':C.card2,'rgba(248,237,216,.4)',2.5)+
        P('M-32 0 C-22 -12 -14 12 -4 0 C6 -12 14 12 24 0 C28 -5 31 -3 34 0','rgba(42,11,22,.55)',3.5,'none')+'</g>'; }
      s+=mito(340,96,-22)+mito(160,86,18)+mito(356,262,30);
      /* Golgi stack, lysosome, centrosome */
      for(i=0;i<4;i++) s+=P('M'+(322+i*4)+' '+(158+i*13)+' C348 '+(146+i*13)+' 378 '+(148+i*13)+' '+(392-i*3)+' '+(162+i*13),
        L?C.mint:C.wine,7,'none');
      s+=circ(150,286,17,L?C.coral:C.card2)+dots([[144,280],[157,292],[152,278]],3,'rgba(42,11,22,.5)')+
        dots([[318,64],[140,150],[378,220],[196,308],[128,214]],4,L?C.cream:C.line);
      if(L) s+=lab(160,70,120,44,'Mitochondrion','end',C.coral,'makes ATP')+
        lab(206,140,118,124,'Nucleus','end',C.cream,'DNA inside')+
        lab(196,262,116,234,'Rough ER','end',C.sky,'ribosomes on it')+
        lab(150,292,116,322,'Lysosome','end')+
        lab(380,80,424,60,'Membrane','start',C.mint,'controls entry')+
        lab(376,178,412,178,'Golgi','start',C.mint,'finishes, ships')+
        lab(378,220,412,244,'Ribosomes','start',C.cream,'build protein')+
        T(292,306,'cytoplasm',{size:12,fill:C.muted,weight:850});
      return close(s);
    }
  };

  diagrams.dna = {
    title:'The DNA double helix',
    alt:'A double helix with sugar and phosphate backbones and base pairs across the middle: adenine with thymine, cytosine with guanine.',
    blankAlt:'Unlabeled double helix in neutral tones.',
    caption:'The backbones are the same all the way down; the order of the bases is the information. A pairs with T, C with G.',
    svg:function(L){
      var s=open(), i, y, x1, x2, t;
      var pairs=[];
      for(i=0;i<=24;i++){ y=34+i*12.4; t=i/24*Math.PI*3.2;
        pairs.push([260+Math.sin(t)*92,260-Math.sin(t)*92,y,Math.cos(t)]); }
      /* rungs first, then backbones over them */
      for(i=0;i<pairs.length;i+=2){ var p=pairs[i], mid=(p[0]+p[1])/2;
        var cols=L?(i%4?[C.sky,C.mint]:[C.coral,C.paper2]):[C.wine,C.card2];
        s+=ln(p[0],p[2],mid,p[2],cols[0],7)+ln(mid,p[2],p[1],p[2],cols[1],7); }
      [0,1].forEach(function(k){
        var d='';
        for(i=0;i<pairs.length;i++) d+=(i?' L':'M')+pairs[i][k].toFixed(1)+' '+pairs[i][2].toFixed(1);
        s+=P(d,L?(k?C.skyDeep:C.mintDeep):C.line,7,'none');
        for(i=0;i<pairs.length;i+=2) s+=circ(pairs[i][k],pairs[i][2],7.5,L?C.cream:C.card2,'rgba(42,11,22,.35)',2);
      });
      if(L) s+=lab(196,60,150,52,'Sugar-phosphate','end',C.mint,'backbone')+
        lab(238,158,158,168,'Base pair','end',C.cream,'the rungs')+
        card(356,84,146,92,C.sky)+T(429,118,'A — T',{size:18,fill:C.sky,weight:900})+
        T(429,150,'C — G',{size:18,fill:C.coral,weight:900})+
        T(429,170,'always',{size:11.5,fill:C.muted,weight:750})+
        lab(322,282,372,292,'Double helix','start',C.cream,'two strands')+
        T(112,322,'base order = the code',{size:12.5,fill:C.muted,weight:900});
      return close(s);
    }
  };

  diagrams.mitosis = {
    title:'Mitosis, stage by stage',
    alt:'Four cells: prophase with condensing chromosomes, metaphase lined up in the middle, anaphase pulled to opposite ends, and telophase with two new nuclei forming.',
    blankAlt:'Unlabeled row of plain cells.',
    caption:'Mitosis makes two identical body cells. Line up in the middle, then pull apart: metaphase before anaphase, every time.',
    svg:function(L){
      var s=open(), i;
      function chrom(x,y,ang,sc){ return '<g transform="translate('+x+' '+y+') rotate('+ang+') scale('+(sc||1)+')">'+
        P('M-7 -17 C-2 -6 2 6 7 17 M7 -17 C2 -6 -2 6 -7 17',L?C.coral:C.wine,6,'none')+
        circ(0,0,4.5,L?C.cream:C.line)+'</g>'; }
      function cellC(cx,cy,r){ return circ(cx,cy,r,'#4a2333',L?C.mint:C.line,3.5); }
      var stages=[
        function(cx){ return circ(cx,150,44,'none','rgba(248,237,216,.4)',2.5)+
          chrom(cx-22,132,24)+chrom(cx+18,124,-30)+chrom(cx+4,172,60)+chrom(cx-26,176,-12)+chrom(cx+28,168,14); },
        function(cx){ var t=P('M'+(cx-45)+' 96 L'+cx+' 150 L'+(cx-45)+' 204 M'+(cx+45)+' 96 L'+cx+' 150 L'+(cx+45)+' 204',
            'rgba(142,201,232,.55)',2.5,'none');
          return t+chrom(cx,108,90)+chrom(cx,150,90)+chrom(cx,192,90)+
            dots([[cx-45,150],[cx+45,150]],7,L?C.sky:C.wine); },
        function(cx){ return P('M'+(cx-46)+' 150 L'+(cx-16)+' 118 M'+(cx-46)+' 150 L'+(cx-16)+' 182 '+
            'M'+(cx+46)+' 150 L'+(cx+16)+' 118 M'+(cx+46)+' 150 L'+(cx+16)+' 182','rgba(142,201,232,.55)',2.5,'none')+
          chrom(cx-30,120,50,0.8)+chrom(cx-30,182,-50,0.8)+chrom(cx+30,120,-50,0.8)+chrom(cx+30,182,50,0.8)+
          dots([[cx-46,150],[cx+46,150]],7,L?C.sky:C.wine); },
        function(cx){ return circ(cx-30,150,28,L?'#6b4a7a':C.card2,'rgba(248,237,216,.5)',2.5)+
          circ(cx+30,150,28,L?'#6b4a7a':C.card2,'rgba(248,237,216,.5)',2.5)+
          P('M'+cx+' 92 C'+(cx-10)+' 126 '+(cx-10)+' 174 '+cx+' 208','rgba(143,224,189,.8)',3.5,'none')+
          P('M'+(cx-44)+' 138 C'+(cx-30)+' 128 '+(cx-16)+' 138 '+(cx-20)+' 152 M'+(cx+16)+' 138 C'+(cx+30)+' 128 '+(cx+44)+' 138 '+(cx+40)+' 152',
            'rgba(248,237,216,.5)',3,'none'); }];
      var names=[['Prophase','chromosomes condense'],['Metaphase','lined up in the middle'],
                 ['Anaphase','pulled apart'],['Telophase','two nuclei form']];
      for(i=0;i<4;i++){ var cx=72+i*126;
        s+=cellC(cx,150,56)+(L?stages[i](cx):circ(cx,150,26,C.card2));
        if(L){ s+=T(cx,246,names[i][0],{size:14.5,fill:C.mint,weight:900})+
                 T(cx,268,names[i][1],{size:10.5,fill:C.muted,weight:700});
          if(i<3) s+=arrow(cx+64,150,cx+60+14,150,C.coral,3); } }
      if(L) s+=pill(260,322,'two identical body cells',C.mint,C.dark,12.5);
      return close(s);
    }
  };

  diagrams.genetics = {
    title:'A Punnett square',
    alt:'A Punnett square with one parent\u2019s alleles across the top and the other down the side, each box an equally likely combination for an offspring.',
    blankAlt:'Unlabeled empty grid on exam paper.',
    caption:'Capital is dominant, lower case recessive. A recessive trait shows only when both copies are recessive, and each child is a fresh draw.',
    svg:function(L){
      var s=open()+paper(46,34,428,292), i,j;
      var x0=196,y0=104,cell=92;
      for(i=0;i<2;i++) for(j=0;j<2;j++)
        s+=rect(x0+i*cell,y0+j*cell,cell,cell,0,L?['rgba(143,224,189,.55)','rgba(142,201,232,.5)',
          'rgba(142,201,232,.5)','rgba(255,138,115,.5)'][j*2+i]:C.cream,C.ink,2.5);
      if(L){
        s+=T(x0+46,84,'A',{size:24,fill:C.ink,weight:900})+T(x0+138,84,'a',{size:24,fill:C.ink,weight:900})+
          T(168,y0+54,'A',{size:24,fill:C.ink,weight:900})+T(168,y0+146,'a',{size:24,fill:C.ink,weight:900});
        ['AA','Aa','Aa','aa'].forEach(function(v,k){
          s+=T(x0+46+(k%2)*cell,y0+56+Math.floor(k/2)*cell,v,{size:26,fill:C.ink,weight:900}); });
        s+=T(288,58,'one parent\u2019s alleles',{size:12.5,fill:'#6b4350',weight:850})+
          '<g transform="rotate(-90 128 196)">'+T(128,196,'the other parent\u2019s',{size:12.5,fill:'#6b4350',weight:850})+'</g>'+
          T(288,316,'each box: one equally likely offspring',{size:12.5,fill:'#6b4350',weight:850});
      } else s+=pencilI(424,80,30);
      return close(s);
    }
  };

  diagrams.ecology = {
    title:'Energy through a food chain',
    alt:'Sunlight to a green plant producer, to a plant-eating consumer, to a predator, with decomposers returning nutrients and energy lost as heat at every step.',
    blankAlt:'Unlabeled sun, plant and animals with no arrows.',
    caption:'Arrows point where the energy goes, so they point at the eater. Most energy is lost as heat at each step, which is why chains stay short.',
    svg:function(L){
      var s=open(), i;
      /* ground and sun */
      s+=P('M14 300 C140 282 380 282 506 300 L506 360 L14 360 Z','none',0,L?'#2e4038':C.card);
      for(i=0;i<12;i++){ var a=i/12*Math.PI*2;
        s+=ln(72+Math.cos(a)*38,72+Math.sin(a)*38,72+Math.cos(a)*50,72+Math.sin(a)*50,L?C.coral:C.wine,4); }
      s+=circ(72,72,32,L?C.coral:C.card2);
      /* plant */
      s+=P('M168 306 C168 262 166 226 168 190',L?C.mintDeep:C.wine,7,'none');
      [[168,196,-1],[168,176,1],[168,232,1],[168,216,-1],[168,156,-1]].forEach(function(p){
        s+='<g transform="translate('+p[0]+' '+p[1]+') scale('+p[2]+' 1)">'+
           P('M0 0 C26 -26 58 -28 74 -14 C62 12 28 18 0 0 Z','none',0,L?C.mint:C.card2)+
           P('M4 -2 C28 -10 52 -12 70 -13','rgba(42,11,22,.35)',2.5,'none')+'</g>'; });
      /* rabbit */
      var fur=L?C.paper2:C.card2;
      s+=ell(306,268,44,28,fur)+circ(346,238,19,fur)+
        ell(338,196,7,28,fur)+ell(356,198,7,26,fur)+
        ell(338,198,3,19,L?C.coral:C.wine)+ell(356,200,3,17,L?C.coral:C.wine)+
        circ(352,236,3.5,C.dark)+circ(264,256,11,C.cream)+
        P('M288 292 L330 292 M330 290 L352 290',fur,10,'none');
      /* fox */
      var fox=L?'#c96a4e':C.card2;
      s+=P('M398 252 C410 228 446 220 468 232 C482 240 484 260 472 272 C448 288 406 282 398 252 Z','none',0,fox)+
        P('M462 238 L500 224 L488 252 C478 260 466 254 462 238 Z','none',0,fox)+
        poly('466,232 462,204 480,222',fox)+poly('482,228 486,202 496,222',fox)+
        P('M400 246 C376 238 362 252 368 274 C380 288 402 280 406 262 Z','none',0,fox)+
        P('M372 262 C380 256 390 258 396 264 C390 278 378 280 372 274 Z','none',0,C.cream)+
        P('M418 280 L416 306 M462 278 L464 306',fox,9,'none')+circ(482,236,3.5,C.dark);
      /* decomposers: fungi */
      [[120,322],[152,332]].forEach(function(p){
        s+=rect(p[0]-5,p[1]-4,10,18,4,C.cream,'none',0)+
           P('M'+(p[0]-20)+' '+p[1]+' C'+(p[0]-16)+' '+(p[1]-20)+' '+(p[0]+16)+' '+(p[1]-20)+' '+(p[0]+20)+' '+p[1]+' Z',
             'none',0,L?C.coralDeep:C.wine); });
      if(L) s+=arrow(108,104,148,150,C.coral,3.5)+arrow(212,232,256,244,C.mint,4)+
        arrow(362,220,398,224,C.mint,4)+
        T(212,108,'Producer',{size:13.5,fill:C.mint,weight:900})+
        T(212,126,'makes its own food',{size:11,fill:C.muted,weight:700})+
        T(306,164,'Herbivore',{size:13.5,fill:C.cream,weight:900})+
        T(448,182,'Carnivore',{size:13.5,fill:C.coral,weight:900})+
        T(58,136,'sunlight',{size:12,fill:C.coral,weight:900})+
        T(332,342,'decomposers return nutrients · heat is lost at each step',
          {size:12,fill:C.muted,weight:850});
      return close(s);
    }
  };

  /* ================= chemistry and physics ================= */
  diagrams.atom = {
    title:'Inside an atom',
    alt:'An atom with protons and neutrons packed in a small nucleus and electrons in shells around it, most of the atom being empty space.',
    blankAlt:'Unlabeled nucleus and shell circles.',
    caption:'Protons decide which element it is, neutrons change the isotope, electrons do the chemistry. This drawing is not to scale: the nucleus is far smaller.',
    svg:function(L){
      var s=open(), i;
      [62,102,142].forEach(function(r){ s+=circ(250,180,r,'none','rgba(142,201,232,.45)',2.5); });
      if(L){
        [[250,118],[250,242],[162,128],[338,128],[148,180],[352,180],[180,262],[320,262],
         [128,108],[372,252]].forEach(function(p){
          s+=circ(p[0],p[1],10,C.sky,'rgba(42,11,22,.4)',2)+
             T(p[0],p[1]+5,'-',{size:15,fill:C.dark,weight:900}); });
      }
      var nuc=[[250,180,1],[228,164,0],[272,162,1],[226,196,1],[274,196,0],[250,150,0],
               [250,212,1],[212,180,0],[288,180,1],[238,132,1],[264,230,0]];
      for(i=0;i<nuc.length;i++){
        s+=circ(nuc[i][0],nuc[i][1],17,L?(nuc[i][2]?C.coral:C.paper2):C.card2,'rgba(42,11,22,.45)',2);
        if(L&&nuc[i][2]) s+=T(nuc[i][0],nuc[i][1]+6,'+',{size:16,fill:C.dark,weight:900}); }
      if(L) s+=lab(282,164,392,92,'Protons','start',C.coral,'positive')+
        lab(226,158,130,84,'Neutrons','end',C.cream,'no charge')+
        lab(352,182,398,200,'Electrons','start',C.sky,'in shells')+
        T(250,344,'nucleus: tiny, dense, nearly all the mass',{size:12.5,fill:C.muted,weight:900});
      return close(s);
    }
  };

  diagrams['ph-scale'] = {
    title:'The pH scale',
    alt:'A bar from acidic through neutral in the middle to basic, with familiar examples and the rule that each whole step is a tenfold change.',
    blankAlt:'Unlabeled neutral bar with a flask and drop.',
    caption:'Each whole pH step is ten times more or less acidic, not a little more. Neutral sits in the middle; blood is kept just above it.',
    svg:function(L){
      var s=open(), i;
      function flask(x,y,fill){ return '<g transform="translate('+x+' '+y+')">'+
        P('M-10 -52 L10 -52 L10 -24 L38 34 C42 44 34 52 22 52 L-22 52 C-34 52 -42 44 -38 34 L-10 -24 Z',
          'rgba(248,237,216,.85)',3,'rgba(248,237,216,.12)')+
        P('M-24 6 C-8 -2 8 14 24 6 L34 34 C37 42 31 48 21 48 L-21 48 C-31 48 -37 42 -34 34 Z','none',0,fill)+
        dots([[-10,28],[8,36],[16,20]],4,'rgba(248,237,216,.7)')+'</g>'; }
      if(!L) return close(s+flask(196,116,C.card2)+flask(330,116,C.card2)+
        rect(48,238,424,36,18,C.card2,C.line,2)+dots([[236,256],[260,256],[284,256]],4,C.line));
      s+=flask(120,104,C.coralDeep)+flask(260,104,C.mintDeep)+flask(400,104,C.skyDeep);
      var cols=['#df5b50','#e8735f','#ff8a73','#ffa184','#f3c39a','#cfe3b4','#8fe0bd',
                '#8fe0bd','#9fdccb','#8ec9e8','#6fb0d4','#4d8fb8','#3f76a4','#33506e'];
      for(i=0;i<14;i++) s+=rect(48+i*(424/14),216,424/14+0.6,36,0,cols[i],'none',0);
      s+=rect(48,216,424,36,18,'none',C.line,2);
      [[48,'0'],[260,'7'],[472,'14']].forEach(function(p){
        s+=ln(p[0],256,p[0],268,C.muted,2.5)+T(p[0],290,p[1],{size:16,weight:900}); });
      s+=T(120,182,'Acidic',{size:15,fill:C.coral,weight:900})+
        T(120,200,'lemon, stomach acid',{size:11.5,fill:C.muted,weight:700})+
        T(260,182,'Neutral',{size:15,fill:C.mint,weight:900})+
        T(260,200,'pure water',{size:11.5,fill:C.muted,weight:700})+
        T(400,182,'Basic',{size:15,fill:C.sky,weight:900})+
        T(400,200,'soap, bleach',{size:11.5,fill:C.muted,weight:700})+
        T(260,330,'each whole step = ten times the acidity',{size:13,fill:C.muted,weight:900});
      return close(s);
    }
  };

  diagrams.periodic = {
    title:'Reading the periodic table',
    alt:'The shape of the periodic table with metals on the left, nonmetals on the right, noble gases in the last column, groups running down and periods across.',
    blankAlt:'Unlabeled grid of plain element blocks.',
    caption:'Columns share behavior because they share outer electrons. Position alone tells you a lot before you know the element.',
    svg:function(L){
      var s=open(), r,c;
      /* real silhouette: 18 groups, gaps in the first three periods */
      var rows=[[0,17],[0,1,12,13,14,15,16,17],[0,1,12,13,14,15,16,17],
                null,null,null,null];
      for(r=0;r<7;r++){
        var cols=rows[r]||[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17];
        for(var k=0;k<cols.length;k++){ c=cols[k];
          var fill=!L?C.card2:(c===17?C.mint:(c>=14||(r===0&&c===0)?C.sky:
                   (c>=12&&r<4?C.paper2:C.coral)));
          if(L&&c>=2&&c<=11) fill='#c96a5e';
          s+=rect(52+c*24,74+r*27,21,24,3,fill,'rgba(42,11,22,.45)',1.2); } }
      if(L){
        s+=arrow(52,56,470,56,C.cream,2.5)+T(261,44,'periods run across',{size:12.5,fill:C.muted,weight:900})+
          arrow(36,74,36,260,C.cream,2.5)+
          '<g transform="rotate(-90 22 168)">'+T(22,168,'groups run down',{size:12.5,fill:C.muted,weight:900})+'</g>'+
          pill(140,306,'metals',C.coral,C.dark,12.5)+
          pill(258,306,'transition metals','#c96a5e',C.dark,12.5)+
          pill(384,306,'nonmetals',C.sky,C.dark,12.5)+
          T(470,282,'noble',{size:11.5,fill:C.mint,weight:900})+
          T(470,298,'gases',{size:11.5,fill:C.mint,weight:900})+
          T(240,340,'same column, similar behavior',{size:12.5,fill:C.muted,weight:850});
      }
      return close(s);
    }
  };

  diagrams.bonds = {
    title:'Ionic and covalent bonds',
    alt:'Two panels: an ionic bond where an electron transfers from a metal to a nonmetal leaving opposite charges that attract, and a covalent bond where atoms share a pair of electrons.',
    blankAlt:'Unlabeled pairs of atoms in two panels.',
    caption:'Metal with nonmetal usually transfers; nonmetal with nonmetal usually shares. Both are atoms chasing a full outer shell.',
    svg:function(L){
      var s=open()+card(20,40,232,272,L?C.coral:C.line)+card(268,40,232,272,L?C.sky:C.line);
      function atom(x,y,r,fill,shell){ return circ(x,y,r+22,'none','rgba(248,237,216,.35)',2.5)+
        circ(x,y,r,fill,'rgba(42,11,22,.4)',2)+(shell||''); }
      s+=atom(84,168,34,L?C.coral:C.card2)+atom(192,168,40,L?C.sky:C.card2)+
        atom(340,168,36,L?C.sky:C.card2)+atom(432,168,36,L?C.mint:C.card2);
      if(L){
        s+=T(136,78,'Ionic',{size:18,fill:C.coral,weight:900})+
          T(384,78,'Covalent',{size:18,fill:C.sky,weight:900})+
          circ(128,116,10,C.cream)+T(128,121,'-',{size:15,fill:C.dark,weight:900})+
          arrow(104,108,162,116,C.cream,3)+
          T(84,176,'+',{size:24,fill:C.dark,weight:900})+
          T(192,176,'-',{size:24,fill:C.dark,weight:900})+
          T(136,268,'electron transferred',{size:13.5,fill:C.cream,weight:900})+
          T(136,290,'opposite charges attract',{size:11.5,fill:C.muted,weight:700})+
          circ(378,152,10,C.cream)+circ(394,184,10,C.cream)+
          T(378,157,'-',{size:15,fill:C.dark,weight:900})+T(394,189,'-',{size:15,fill:C.dark,weight:900})+
          ell(386,168,30,44,'none','rgba(248,237,216,.6)',2.5)+
          T(384,268,'electrons shared',{size:13.5,fill:C.cream,weight:900})+
          T(384,290,'both atoms fill their shell',{size:11.5,fill:C.muted,weight:700});
      }
      return close(s);
    }
  };

  diagrams.experiment = {
    title:'Designing a fair experiment',
    alt:'Two plant trays, a control group and a test group, with one independent variable changed, the dependent variable measured, and everything else kept the same.',
    blankAlt:'Unlabeled trays of seedlings under lamps.',
    caption:'Change one thing, measure one thing, hold the rest still. Without a control group you cannot say the change caused the result.',
    svg:function(L){
      var s=open(), i;
      [136,384].forEach(function(cx,k){
        s+=card(cx-108,64,216,224,L?(k?C.mint:C.sky):C.line)+
          P('M'+(cx-34)+' 118 L'+(cx+34)+' 118 L'+(cx+18)+' 88 L'+(cx-18)+' 88 Z','none',0,C.cream)+
          ln(cx,64,cx,88,C.muted,4)+
          poly((cx-30)+',122 '+(cx+30)+',122 '+(cx+72)+',226 '+(cx-72)+',226',
               L?(k?'rgba(255,138,115,.22)':'rgba(142,201,232,.14)'):'rgba(248,237,216,.06)')+
          rect(cx-76,238,152,30,7,'#5c3a2e','none',0);
        for(i=0;i<4;i++){ var x=cx-46+i*36, h=(L&&k?62:40)+(i%2)*8;
          s+=P('M'+x+' 240 L'+x+' '+(240-h),L?C.mintDeep:C.wine,5,'none')+
             P('M'+x+' '+(240-h)+' C'+(x-22)+' '+(226-h)+' '+(x-28)+' '+(208-h)+' '+(x-24)+' '+(198-h)+
               ' C'+(x-6)+' '+(200-h)+' '+x+' '+(216-h)+' '+x+' '+(240-h)+' Z','none',0,L?C.mint:C.card2)+
             P('M'+x+' '+(240-h)+' C'+(x+22)+' '+(226-h)+' '+(x+28)+' '+(208-h)+' '+(x+24)+' '+(198-h)+
               ' C'+(x+6)+' '+(200-h)+' '+x+' '+(216-h)+' '+x+' '+(240-h)+' Z','none',0,L?C.mint:C.card2); }
      });
      if(L) s+=T(136,46,'Control group',{size:15,fill:C.sky,weight:900})+
        T(384,46,'Test group',{size:15,fill:C.mint,weight:900})+
        T(260,318,'change one variable · measure the outcome',{size:13.5,fill:C.cream,weight:900})+
        T(260,340,'soil, water, pots and temperature kept the same',{size:12,fill:C.muted,weight:750});
      return close(s);
    }
  };

  diagrams.microscope = {
    title:'Parts of a microscope',
    alt:'A compound microscope with eyepiece, tube, rotating nosepiece and objective lenses, stage with clips, coarse and fine focus knobs, light source, arm and base.',
    blankAlt:'Unlabeled compound microscope.',
    caption:'Start on the lowest objective, focus coarse then fine, and carry it by the arm and base. Total magnification is eyepiece times objective.',
    svg:function(L){
      var s=open();
      var body=L?'#3e4c58':C.card2, trim='#c9ccd0';
      s+=rect(150,322,230,18,9,body,'none',0)+                     /* base */
        P('M340 326 C368 260 370 170 336 104 L304 122 C330 178 330 262 308 326 Z','none',0,body)+ /* arm */
        '<g transform="rotate(18 268 150)">'+
        rect(246,52,44,128,10,body,'none',0)+                      /* tube */
        rect(240,30,56,30,8,trim,'none',0)+rect(252,18,32,16,6,C.ink,'none',0)+ /* eyepiece */
        ell(268,186,52,16,trim)+                                   /* nosepiece */
        rect(232,190,17,38,4,'#9aa0a6','none',0)+rect(260,196,17,48,4,'#9aa0a6','none',0)+
        rect(288,190,17,32,4,'#9aa0a6','none',0)+rect(232,216,17,6,2,'#a84a42','none',0)+rect(260,230,17,6,2,'#3f7a68','none',0)+rect(288,210,17,6,2,'#406a8a','none',0)+'</g>'+
        rect(150,252,196,14,5,trim,'none',0)+                      /* stage */
        rect(196,240,86,9,3,'rgba(142,201,232,.75)','none',0)+    /* slide */
        P('M206 240 L232 228 M272 240 L252 228',C.muted,4,'none')+
        circ(238,300,20,L?C.coral:C.wine)+circ(238,300,11,C.cream)+ /* light */
        circ(356,268,26,trim)+circ(356,268,15,body)+              /* coarse focus */
        circ(392,300,16,trim)+circ(392,300,8,body);               /* fine focus */
      if(L) s+=lab(238,36,180,34,'Eyepiece','end',C.cream,'usually 10×')+
        lab(214,196,158,188,'Objectives','end',C.mint,'start on the lowest')+
        lab(196,246,140,252,'Stage + slide','end')+
        lab(222,306,156,318,'Light source','end',C.coral)+
        lab(330,130,384,110,'Arm','start')+
        lab(372,262,418,246,'Coarse focus','start')+
        lab(398,306,430,316,'Fine focus','start')+
        T(260,356,'base',{size:11.5,fill:C.muted,weight:850});
      return close(s);
    }
  };

  diagrams.circuit = {
    title:'A simple circuit',
    alt:'A battery, switch, bulb and resistor joined by wire in a complete loop, with current flowing only when the switch is closed.',
    blankAlt:'Unlabeled battery, bulb and wire loop.',
    caption:'No complete loop, no current. Voltage is the push, current is the flow, resistance is what the flow has to squeeze through.',
    svg:function(L){
      var s=open(), wire=L?C.cream:C.line;
      s+=rect(96,96,328,176,18,'none',wire,5);
      /* battery on the left, bulb top, resistor right, switch bottom */
      s+=rect(72,150,48,72,8,L?C.coral:C.card2,'none',0)+rect(88,140,16,12,3,C.cream,'none',0)+
        rect(72,182,48,8,0,'rgba(42,11,22,.35)','none',0)+
        circ(260,96,34,L?'#f3c39a':C.card2,C.cream,3.5)+
        P('M244 118 L252 92 L262 108 L270 88 L278 118',L?C.coralDeep:C.wine,3.5,'none')+
        rect(240,124,40,16,4,C.muted,'none',0);
      if(L){ for(var i=0;i<8;i++){ var a=i/8*Math.PI*2;
        s+=ln(260+Math.cos(a)*42,96+Math.sin(a)*42,260+Math.cos(a)*52,96+Math.sin(a)*52,C.coral,3.5); } }
      s+=P('M424 140 L406 154 L442 170 L406 186 L442 202 L424 216',L?C.mint:C.wine,6,'none')+
        circ(216,272,7,C.cream)+circ(292,272,7,C.cream)+
        ln(216,272,L?292:282,L?272:238,L?C.mint:C.line,6);
      if(L) s+=T(58,252,'battery',{size:12.5,fill:C.coral,weight:900})+
        T(58,270,'voltage',{size:11,fill:C.muted,weight:750})+
        T(260,36,'bulb: energy out as light and heat',{size:12.5,fill:C.coral,weight:900})+
        T(466,252,'resistor',{size:12.5,fill:C.mint,weight:900})+
        T(254,310,'switch closed: loop complete',{size:12.5,fill:C.mint,weight:900})+
        arrow(150,96,196,96,C.sky,4)+arrow(340,272,300,272,C.sky,4)+
        T(172,80,'current',{size:12,fill:C.sky,weight:900});
      return close(s);
    }
  };

  diagrams.wave = {
    title:'Parts of a wave',
    alt:'A wave with crests and troughs, amplitude measured from the rest line, wavelength from crest to crest, and frequency as how many waves pass each second.',
    blankAlt:'Unlabeled wave on exam paper.',
    caption:'Amplitude carries the energy, so louder and brighter mean taller. Frequency sets pitch and colour; wavelength shrinks as frequency rises.',
    svg:function(L){
      var s=open()+paper(36,54,448,252), i, d='';
      s+=ln(84,182,456,182,'rgba(56,21,34,.4)',2.5,'7 7');
      for(i=0;i<=72;i++){ var x=84+i*5.16, y=182-Math.sin(i/72*Math.PI*4)*72;
        d+=(i?' L':'M')+x.toFixed(1)+' '+y.toFixed(1); }
      s+=P(d,L?C.skyDeep:'rgba(56,21,34,.55)',4.5,'none');
      if(L){
        s+=circ(130,110,7,C.coralDeep)+circ(316,110,7,C.coralDeep)+circ(223,254,7,C.mintDeep)+
          T(130,92,'crest',{size:13.5,fill:C.coralDeep,weight:900})+
          T(223,284,'trough',{size:13.5,fill:C.mintDeep,weight:900})+
          P('M130 120 L130 182',C.coralDeep,3,'none')+
          T(104,158,'amplitude',{size:12.5,fill:C.coralDeep,weight:900})+
          ln(130,78,316,78,C.ink,2.5)+ln(316,70,316,102,C.ink,2)+
          T(268,68,'wavelength: crest to crest',{size:12.5,fill:C.ink,weight:900})+
          T(408,172,'rest line',{size:11.5,fill:'#6b4350',weight:850})+
          T(268,326,'frequency: waves passing each second',{size:12.5,fill:'#6b4350',weight:850});
      }
      return close(s);
    }
  };

  diagrams.motion = {
    title:'Speed, velocity and acceleration',
    alt:'A cart shown at equal time intervals with the gaps growing, beside the ideas of speed as distance over time, velocity with direction, and acceleration as changing velocity.',
    blankAlt:'Unlabeled cart on a track.',
    caption:'Velocity needs a direction, so turning a corner at steady speed is still acceleration. Growing gaps in equal times mean speeding up.',
    svg:function(L){
      var s=open(), i;
      s+=ln(30,286,496,286,C.cream,5);
      for(i=0;i<12;i++) s+=ln(46+i*40,286,34+i*40,304,C.line,4);
      function cart(x,y,fill,op){ return '<g opacity="'+op+'">'+
        rect(x-34,y-38,68,30,8,fill,'none',0)+rect(x-20,y-62,36,28,7,fill,'none',0)+
        rect(x-14,y-56,24,16,4,C.bg,'none',0)+
        circ(x-20,y,11,C.ink,C.cream,3)+circ(x+20,y,11,C.ink,C.cream,3)+'</g>'; }
      if(L){
        s+=cart(84,274,C.sky,0.35)+cart(168,274,C.sky,0.55)+cart(282,274,C.sky,0.78)+cart(430,274,C.coral,1)+
          arrow(452,206,498,206,C.coral,4)+
          T(126,330,'small gap',{size:11.5,fill:C.muted,weight:850})+
          T(356,330,'bigger gap, same time: faster',{size:11.5,fill:C.mint,weight:900});
        var rows=[['Speed','distance / time',C.sky],['Velocity','speed with direction',C.mint],
                  ['Acceleration','velocity changing',C.coral]];
        for(i=0;i<3;i++){ var x=24+i*164;
          s+=card(x,44,152,84,rows[i][2])+T(x+76,82,rows[i][0],{size:15,fill:rows[i][2],weight:900})+
             T(x+76,106,rows[i][1],{size:11.5,fill:C.muted,weight:750}); }
        s+=T(260,168,'the same cart, photographed at equal times',{size:12.5,fill:C.muted,weight:850});
      } else s+=cart(260,274,C.card2,1)+circ(430,80,30,C.card2);
      return close(s);
    }
  };

  diagrams.energy = {
    title:'Potential and kinetic energy',
    alt:'A pendulum at its highest points with the most potential energy and at the bottom moving fastest with the most kinetic energy, total energy conserved.',
    blankAlt:'Unlabeled pendulum at rest.',
    caption:'Energy is not used up, it changes form. A real pendulum slowly stops because friction turns its energy into heat.',
    svg:function(L){
      var s=open();
      s+=rect(120,36,280,14,7,C.cream,'none',0)+circ(260,50,10,C.mint);
      function bob(x,y,fill,op){ return '<g opacity="'+op+'">'+ln(260,50,x,y,C.muted,3.5)+
        circ(x,y,30,fill,'rgba(42,11,22,.4)',2.5)+
        P('M'+(x-16)+' '+(y-12)+' C'+(x-8)+' '+(y-20)+' '+(x+4)+' '+(y-21)+' '+(x+10)+' '+(y-17),
          'rgba(248,237,216,.7)',4,'none')+'</g>'; }
      if(L){
        s+=P('M118 196 C170 286 350 286 402 196','rgba(248,237,216,.35)',2.5,'none')+
          bob(118,196,C.sky,0.9)+bob(402,196,C.sky,0.9)+bob(260,292,C.coral,1)+
          T(118,156,'highest',{size:13,fill:C.sky,weight:900})+
          T(118,174,'most potential',{size:11.5,fill:C.muted,weight:800})+
          T(402,156,'highest',{size:13,fill:C.sky,weight:900})+
          T(402,174,'most potential',{size:11.5,fill:C.muted,weight:800})+
          arrow(300,292,348,292,C.coral,4)+
          T(260,344,'lowest and fastest: most kinetic',{size:12.5,fill:C.coral,weight:900})+
          pill(260,96,'total energy stays the same',C.mint,C.dark,12.5);
      } else s+=bob(260,282,C.card2,1);
      return close(s);
    }
  };

  /* ---- anatomical / material detail, drawn over the plates ----
     Tissue texture and landmarks a flat shape cannot show: trabeculae
     and papillary muscle, finer bronchial branching, gyri shading,
     bone modelling, fascicles, rugae and haustra, cortical stipple,
     biconcave red-cell rims, chromatin, glass and metal reflections.
     Detail that would give an answer away (fissures, alveoli, stage
     figures) is drawn only on the labelled version; blank plates get
     neutral modelling only, and no detail ever contains text. */
  var DK='rgba(24,8,12,.38)', HI='rgba(255,238,220,.34)', MD='rgba(24,8,12,.20)';
  function stipple(pts,r,c){ return dots(pts,r||1.8,c||MD); }
  var DETAIL={
    heart:function(){ return P('M202 210 C214 202 228 204 240 214 M200 240 C212 232 228 234 238 244 M208 268 C218 262 230 264 236 272',DK,2.6,'none')+
      P('M278 212 C292 204 308 206 318 216 M276 244 C290 236 306 238 314 248 M282 274 C292 268 304 270 310 278',DK,2.6,'none')+
      P('M218 228 C216 244 218 258 224 270 M298 230 C296 248 298 264 304 278',HI,3,'none')+
      P('M184 168 C230 182 300 182 344 164',DK,3,'none')+
      P('M196 118 C190 170 198 238 228 288',HI,4,'none')+
      P('M338 130 C342 190 330 252 300 296','rgba(24,8,12,.30)',5,'none')+
      stipple([[206,130],[222,122],[300,122],[318,134],[188,200],[340,210],[250,300],[272,150]]); },
    lungs:function(L){ var s=P('M114 204 C102 220 96 238 96 258 M114 204 C126 222 130 240 128 262 M170 246 C162 264 162 282 168 300 M98 128 C86 120 78 108 76 94',HI,2.6,'none')+
      P('M326 206 C338 222 344 240 342 260 M326 206 C314 224 312 242 316 264 M336 126 C348 118 354 106 354 92',HI,2.6,'none')+
      P('M84 120 C72 170 72 240 86 292',HI,5,'none')+P('M348 118 C360 170 360 240 346 290',MD,6,'none')+
      stipple([[104,160],[130,140],[150,280],[96,250],[320,160],[296,282],[340,240],[180,120],[250,116]],1.7,'rgba(24,8,12,.26)');
      return s+(L?P('M70 172 C116 190 160 194 198 188 M360 194 C316 212 274 218 236 214',HI,1.6,'none'):''); },
    'brain-neuron':function(){ return P('M62 92 C80 76 106 82 102 100 M134 70 C156 58 180 68 174 86 M198 94 C218 88 234 102 226 118 M68 148 C90 134 114 142 110 160 M146 142 C170 130 192 140 186 158',HI,2.4,'none')+
      P('M48 130 C44 92 66 62 104 50',HI,5,'none')+P('M232 82 C250 108 246 146 224 166',MD,6,'none')+
      stipple([[340,88],[362,104],[350,112],[366,84]],1.8,DK); },
    skeleton:function(){ return P('M228 220 L240 268 M292 220 L284 268 M240 286 L240 328 M282 286 L282 328 M204 108 L192 150 M316 108 L328 150',MD,3,'none')+
      P('M242 24 C248 14 262 10 272 14',HI,3,'none')+
      P('M214 186 C228 176 246 176 258 184 M306 186 C292 176 274 176 262 184',MD,2.6,'none')+
      stipple([[236,240],[286,240],[240,306],[284,306],[260,120]],1.6,MD); },
    muscle:function(){ return P('M88 108 C98 158 98 220 90 262 M116 104 C128 156 128 224 116 268 M140 128 C146 172 144 222 134 254',HI,2.4,'none')+
      P('M52 70 L52 300',HI,4,'none')+stipple([[100,140],[124,190],[104,240],[220,90],[280,130],[330,100]]); },
    digestive:function(){ return P('M196 104 C228 88 282 86 322 100',HI,5,'none')+
      P('M306 126 C320 120 338 128 340 144 M300 148 C316 142 334 150 332 166 M302 172 C314 168 326 172 324 182',DK,2.4,'none')+
      P('M188 226 L188 310 M332 226 L332 294',HI,4,'none')+
      stipple([[220,116],[252,104],[292,112],[250,182],[282,186],[240,250],[290,282],[262,306]],1.7,DK); },
    kidney:function(){ return P('M72 96 C60 130 62 190 84 224',HI,5,'none')+
      stipple([[84,100],[96,82],[124,70],[72,150],[82,206],[110,232],[140,238],[162,92],[66,180],[132,60]],2,'rgba(24,8,12,.34)')+
      P('M302 66 C316 54 340 60 344 76',HI,2.4,'none'); },
    blood:function(){ return P('M40 108 C160 82 360 82 482 110',HI,3,'none')+
      P('M70 140 C80 132 96 130 106 136 M136 194 C148 186 166 186 176 192 M216 134 C228 128 244 128 252 134 M306 208 C318 200 336 200 346 206 M398 146 C410 140 426 140 434 146',HI,3,'none')+
      stipple([[120,180],[220,180],[320,250],[440,190],[180,130],[380,250]],1.8,'rgba(255,238,220,.25)'); },
    cell:function(){ return P('M150 80 C128 116 120 170 126 226',HI,4,'none')+
      stipple([[200,140],[224,128],[256,142],[210,200],[262,206],[236,220],[190,176],[276,168]],2,'rgba(255,238,220,.30)')+
      stipple([[160,130],[330,150],[300,290],[180,300],[370,120],[140,240],[320,60]],1.8,'rgba(255,238,220,.20)'); },
    microscope:function(){ return P('M252 70 L286 180',HI,6,'none')+
      P('M322 130 C340 190 340 262 322 322',HI,4,'none')+
      P('M156 334 L374 334','rgba(0,0,0,.35)',4,'none')+
      P('M336 252 L342 286 M356 244 L356 292 M376 252 L370 286',MD,2.4,'none')+
      P('M202 244 L238 244','rgba(255,255,255,.75)',3,'none')+
      circ(232,294,6,'rgba(255,246,220,.85)')+
      P('M232 200 L238 224 M262 206 L268 238 M292 200 L298 218','rgba(255,255,255,.45)',3,'none'); },
    'ph-scale':function(){ return P('M96 66 L92 140 M236 66 L232 140 M376 66 L372 140','rgba(255,255,255,.38)',4,'none'); },
    experiment:function(){ return stipple([[84,252],[120,260],[170,250],[330,252],[380,260],[430,250],[100,262],[404,262]],2,'rgba(255,238,220,.28)'); },
    ecology:function(){ return P('M278 250 C292 240 316 238 332 246 M410 240 C428 230 452 230 466 240',HI,3,'none')+
      P('M284 282 C300 290 326 290 340 280 M414 272 C434 282 458 280 470 268',MD,3.4,'none')+
      stipple([[60,316],[220,308],[330,316],[450,310],[160,326],[400,328]],2,'rgba(255,238,220,.20)'); },
    circuit:function(){ return P('M238 78 C244 68 258 64 270 68','rgba(255,255,255,.65)',4,'none')+
      P('M80 158 L80 214',HI,4,'none'); },
    energy:function(){ return P('M126 44 L394 44',HI,3,'none'); },
    endocrine:function(){ return P('M236 90 C228 150 232 240 242 320','rgba(255,238,220,.14)',5,'none'); }
  };
  Object.keys(DETAIL).forEach(function(id){
    var d=diagrams[id]; if(!d) return; var orig=d.svg;
    d.svg=function(L){ var s=orig(L), art=DETAIL[id](L), i=s.indexOf('<text');
      return i<0 ? s.replace('</svg>',art+'</svg>') : s.slice(0,i)+art+s.slice(i); };
  });

  root.QUIZ_VISUALS = { diagrams: diagrams };
})(typeof window !== 'undefined' ? window : globalThis);
