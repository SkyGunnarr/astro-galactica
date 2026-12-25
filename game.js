// Made by Convert.cs from the C# source. Do not edit: change the source and convert again.
class Serpent {
  constructor(){
    this.x=0;
    this.y=0;
    this.ang=0;
    this.t=0;
    this.spit=0;
    this.bite=0;
    this.dead=false;
    this.target=null;
    this.path=new Float32Array(120);
    this.n=0;
  }
}
class Pool {
  constructor(){
    this.x=0;
    this.y=0;
    this.t=0;
    this.r=0;
    this.rot=0;
    this.dead=false;
    this.mild=false;
  }
}
class Hole {
  constructor(){
    this.x=0;
    this.y=0;
    this.t=0;
    this.life=0;
    this.bite=0;
    this.dead=false;
  }
}
class Arc {
  constructor(){
    this.p=null;
    this.t=0;
    this.seed=0;
    this.gold=false;
  }
}
class Bird {
  constructor(){
    this.x=0;
    this.y=0;
    this.t=0;
    this.bite=0;
    this.dead=false;
  }
}
class Game {
  static Venom=null;
  static Void=null;
  static Volt=null;
  static Edge=null;
  static Flame=null;
  static Sectors=null;
  static Guides=null;
  static GuideCol=null;
  static Missions=null;
  static Scenes=null;
  static Tour=null;
  static EndLines=null;
  static Rime=null;
  static Gold=null;
  static Shade=null;
  static Acid=null;
  static Blood=null;
  static Honey=null;
  static CoolBase=null;
  static CoolCut=null;
  static Story=null;
  static Cream=null;
  static Amber=null;
  static Mint=null;
  static Danger=null;
  static Ink=null;
  static White=null;
  static Fire=null;
  static FireIn=null;
  static Jet=null;
  static Hull=null;
  static Trim=null;
  static RockCol=null;
  static TCol=null;
  static TAcc=null;
  static TSpr=null;
  static TCell=null;
  static TSize=null;
  static TBack=null;
  static TJet=null;
  static TScore=null;
  static BossCol=null;
  static UfoCol=null;
  static DropName=null;
  static Upgrades=null;
  static DropCol=null;
  static DropInfo=null;
  static Plan=null;
  static stars=null;
  static Tints=null;
  static MenuLight=null;
  static MenuWarm=null;
  static Ice=null;
  static Blaze=null;
  static bandP=null;
  static bandW=null;
  static bandC=null;
  static bandHot=null;
  static bandN=0;
  static SeekCol=null;
  static Fork=null;
  static Branches=null;
  static BranchCol=null;
  static Skills=null;
  constructor(seed,ship){
    this.snakes=[];
    this.pools=[];
    this.holes=[];
    this.arcs=[];
    this.birds=[];
    this.snakeT=0.4;
    this.holeT=0.4;
    this.stormT=0.3;
    this.birdT=0.4;
    this.bladeA=0;
    this.bladeHit=0;
    this.scene=0;
    this.stage=(-1);
    this.leg=0;
    this.legs=3;
    this.won=false;
    this.veil=0;
    this.sent=0;
    this.missed=0;
    this.tier=0;
    this.rocky=1;
    this.hurtBy=1;
    this.darts=[];
    this.embers=[];
    this.powerT=2.4;
    this.strikes=0;
    this.Powers=0;
    this.cool=new Float32Array(36);
    this.toys=[];
    this.flies=[];
    this.droneX=new Float32Array(5);
    this.droneY=new Float32Array(5);
    this.droneTurn=0;
    this.rnd=null;
    this.silent=false;
    this.inX=0;
    this.inY=0;
    this.fire=false;
    this.px=450;
    this.py=1330;
    this.pvx=0;
    this.pvy=0;
    this.lives=3;
    this.gun=0;
    this.hits=0;
    this.lost=0;
    this.ship=0;
    this.hp=0;
    this.MaxHp=0;
    this.topSpeed=0;
    this.pow=0;
    this.rate=0;
    this.hpShow=0;
    this.inv=0;
    this.deadT=0;
    this.enterT=0;
    this.fireT=0;
    this.rocketT=0;
    this.muzzle=0;
    this.lean=0;
    this.lv=new Int32Array(36);
    this.shield=false;
    this.beamHit=0;
    this.beamAt=(-9);
    this.wave=0;
    this.kills=0;
    this.score=0;
    this.time=0;
    this.combo=0;
    this.comboT=0;
    this.bestCombo=0;
    this.over=false;
    this.overT=0;
    this.overWhy="";
    this.scroll=0;
    this.warp=1;
    this.flow=1;
    this.intro=0;
    this.shootT=0;
    this.diveT=0;
    this.ufoT=0;
    this.rockT=0;
    this.clearT=0;
    this.total=0;
    this.slipped=0;
    this.hits0=0;
    this.spat0=0;
    this.spat=0;
    this.peak=0;
    this.metAt=0;
    this.Tally="";
    this.aliens=[];
    this.shots=[];
    this.bombs=[];
    this.drops=[];
    this.rockets=[];
    this.rocks=[];
    this.blasts=[];
    this.flashes=[];
    this.pops=[];
    this.cubes=$arr(2600,()=>new Cube());
    this.cn=0;
    this.sparks=$arr(2600,()=>new Spark());
    this.sn=0;
    this.ufo=false;
    this.ufoX=0;
    this.ufoV=0;
    this.ufoHp=0;
    this.ufoFlash=0;
    this.ufoSnd=0;
    this.boss=false;
    this.bx=0;
    this.by=0;
    this.bhp=0;
    this.bmax=0;
    this.bt=0;
    this.bTimer=0;
    this.bFlash=0;
    this.bLaser=0;
    this.bDrop=0;
    this.bState=0;
    this.bCount=0;
    this.bAlive=null;
    this.tokens=0;
    this.paid=false;
    this.offer=null;
    this.hitstop=0;
    this.shake=0;
    this.hurtFx=0;
    this.aberr=0;
    this.banner=0;
    this.bannerText="";
    this.bannerSub="";
    this.pilotT=0;
    this.shieldAt=(-9);
    this.popAt=(-9);
    this.popX=0;
    this.popY=0;
    this.charge=0;
    this.megaT=0;
    this.megaHit=0;
    this.prismHit=0;
    this.seekFire=0;
    this.prismY=0;
    this.megaLit=false;
    this.seekSide=1;
    this.seekers=[];
    this.forks=[];
    this.prismMain=null;
    this.skill=new Int32Array(15);
    this.shieldT=0;
    (this.rnd=new $Random(seed));
    (this.ship=ship);
    (this.MaxHp=(this.hpShow=Fleet.Hp[ship]));
    (this.topSpeed=Fleet.Speed[ship]);
    (this.pow=Fleet.Power[ship]);
    (this.rate=Fleet.Rate[ship]);
    this.Launch$1();
  }
  BossColumn(x){
    return ((((((x-this.bx))/13)+(Voxels.Boss.w/2)))|0);
  }
  Showing(k){
    return ((k>=14)?this.ExoticShowing(k):((k===9)?((this.snakes.length>0)&&(this.snakes[0].t>1.3)):((k===10)?((this.holes.length>0)&&(this.holes[0].t>1.7)):((k===11)?(((this.arcs.length>0)&&(this.arcs[0].t<0.05))&&(this.arcs[0].p.length>6)):((k===12)?((this.lv[12]>0)&&(this.intro>3)):((this.birds.length>0)&&(this.birds[0].y<620)))))));
  }
  Arsenal(dt){
    let shoot=((((this.fire&&this.Alive)&&(this.enterT<=0))&&(this.clearT===0))&&(this.intro>1.4));
    let hurry=(dt*this.rate);
    (this.snakeT-=hurry);
    (this.holeT-=hurry);
    (this.stormT-=hurry);
    (this.birdT-=hurry);
    if(((shoot&&(this.lv[9]>0))&&(this.snakeT<=0))){
      (this.snakeT=(4.4-(0.7*this.lv[9])));
      for(let i=0;(i<(((this.lv[9]>=3)?2:1)));i++){
        this.snakes.push(Object.assign(new Serpent(),{x:(this.px+Math.imul(((Math.imul(i,2)-(((this.lv[9]>=3)?1:0))|0)),30)),y:(this.py-40),ang:((-1.571)+(((Math.imul(i,2)-1|0))*0.5))}));
      }
      this.Snd(4,0.3,0.6,this.px);
    }
    if(((shoot&&(this.lv[10]>0))&&(this.holeT<=0))){
      (this.holeT=(8.2-(1.1*this.lv[10])));
      this.holes.push(Object.assign(new Hole(),{x:this.px,y:(this.py-60),life:(2.7+(0.35*this.lv[10]))}));
      this.Snd(16,0.35,0.6,this.px);
    }
    if(((shoot&&(this.lv[11]>0))&&(this.stormT<=0))){
      this.Strike();
    }
    if(((shoot&&(this.lv[13]>0))&&(this.birdT<=0))){
      (this.birdT=(9.5-(1.6*this.lv[13])));
      this.birds.push(Object.assign(new Bird(),{x:Game.Clamp(this.px,115,785),y:1300}));
      this.Snd(16,0.5,1.35,this.px);
      this.Shake(0.4);
    }
    this.Snakes(dt);
    this.Pools(dt);
    this.Holes(dt);
    this.Birds(dt);
    this.Spin(dt);
    this.Exotics(dt,shoot);
    for(let i=(this.arcs.length-1|0);(i>=0);i--){
      (this.arcs[i].t+=dt);
      if((this.arcs[i].t>0.26)){
        this.arcs.splice(i,1);
      }
    }
    for(let i=0;(i<this.aliens.length);i++){
      let a=this.aliens[i];
      if((a.dead||(a.tox<=0))){
        continue;
      }
      (a.tox-=dt);
      (a.toxHit-=dt);
      if((this.rnd.NextDouble()<(dt*14))){
        this.Sprk((a.x+this.F((-26),26)),(a.y+this.F((-18),18)),this.F((-10),10),this.F((-70),(-20)),this.F(0.3,0.7),this.F(3,6),Game.Venom);
      }
      if((a.toxHit<=0)){
        (a.toxHit=0.25);
        (a.hp-=((((a.mild?0.3:(0.9+(0.75*this.lv[9]))))*this.pow)*(((a.type===0)?this.Big:1))));
        if((a.hp<=0)){
          this.KillAlien(a,0,0);
        }
      }
    }
  }
  Nearest(x,y,max,ok){
    let best=null;
    for(let $i0=0,$a0=this.aliens;$i0<$a0.length;$i0++){
      let a=$a0[$i0];
      if(((a.dead||(a.y<(-10)))||!ok(a))){
        continue;
      }
      let d=Game.Len((a.x-x),(a.y-y));
      if((d<max)){
        (max=d);
        (best=a);
      }
    }
    return best;
  }
  Snakes(dt){
    for(let $i1=0,$a1=this.snakes;$i1<$a1.length;$i1++){
      let s=$a1[$i1];
      (s.t+=dt);
      (s.spit-=dt);
      (s.bite-=dt);
      if(((s.t>5)||(s.y<(-260)))){
        (s.dead=true);
        continue;
      }
      if(((s.target!==null)&&((s.target.dead||(Game.Len((s.target.x-s.x),(s.target.y-s.y))<46))))){
        (s.target=null);
      }
      if((s.target===null)){
        (s.target=this.Nearest(s.x,s.y,900,((a)=>{
          return (a.tox<=0);
        })));
        if(((s.target===null)&&(s.t<4))){
          (s.target=this.Nearest(s.x,s.y,900,((a)=>{
            return (Game.Len((a.x-s.x),(a.y-s.y))>90);
          })));
        }
      }
      let want=(-1.571);
      if((s.target!==null)){
        (want=Math.atan2((s.target.y-s.y),(s.target.x-s.x)));
      }else{
        if((this.boss&&(s.t<4.2))){
          (want=Math.atan2(((this.by+(40*Game.Sin((s.t*3))))-s.y),((this.bx+(130*Game.Sin((s.t*2))))-s.x)));
        }
      }
      let d=(want-s.ang);
      while((d>3.141592653589793)){
        (d-=6.2832);
      }
      while((d<(-3.141592653589793))){
        (d+=6.2832);
      }
      (s.ang+=Game.Clamp(d,((-5.5)*dt),(5.5*dt)));
      let go=(s.ang+(Game.Sin((s.t*10))*0.85));
      (s.x+=((Game.Cos(go)*470)*dt));
      (s.y+=((Game.Sin(go)*470)*dt));
      let gx=((s.n>1)?(s.x-s.path[2]):99),gy=((s.n>1)?(s.y-s.path[3]):0);
      if((((gx*gx)+(gy*gy))>64)){
        $copy(s.path,0,s.path,2,118);
        (s.n=Math.min(60,(s.n+1|0)));
      }
      (s.path[0]=s.x);
      (s.path[1]=s.y);
      if(((s.spit<=0)&&(s.n>=60))){
        (s.spit=0.085);
        let k=(s.n-1|0);
        if((this.pools.length<120)){
          this.pools.push(Object.assign(new Pool(),{x:(s.path[Math.imul(k,2)]+this.F((-8),8)),y:(s.path[(Math.imul(k,2)+1|0)]+this.F((-8),8)),r:this.F(21,31),rot:this.F(0,6)}));
        }
      }
      if((s.bite>0)){
        continue;
      }
      (s.bite=0.1);
      for(let i=0;(i<this.aliens.length);i++){
        let a=this.aliens[i];
        if(a.dead){
          continue;
        }
        if((Game.Len((a.x-s.x),(a.y-s.y))<50)){
          this.Poison(a);
          this.HitAlien(a,(1+(0.6*this.lv[9])),0,(-200));
        }else{
          for(let k=6;(k<s.n);(k+=6)){
            if((Game.Len((a.x-s.path[Math.imul(k,2)]),(a.y-s.path[(Math.imul(k,2)+1|0)]))<40)){
              this.Poison(a);
              break;
            }
          }
        }
      }
      let c;
      if(this.OnBoss(s.x,s.y,{get v(){return c;},set v($v){c=$v;}})){
        this.HitBoss(c,s.y,(1.5+this.lv[9]));
        this.Sparks(s.x,s.y,4,200,Game.Venom);
      }
      if((this.ufo&&(Game.Len((this.ufoX-s.x),(122-s.y))<56))){
        this.HitUfo(2);
      }
      for(let $i2=0,$a2=this.rocks;$i2<$a2.length;$i2++){
        let r=$a2[$i2];
        if((Game.Len((r.x-s.x),(r.y-s.y))<(r.R+18))){
          this.HitRock(r,3);
        }
      }
    }
    $removeAll(this.snakes,((s)=>{
      return s.dead;
    }));
  }
  Poison(a){
    if((a.tox<=0)){
      (a.toxHit=0.1);
    }
    (a.tox=3);
    (a.mild=false);
  }
  Pools(dt){
    for(let $i3=0,$a3=this.pools;$i3<$a3.length;$i3++){
      let p=$a3[$i3];
      (p.t+=dt);
      (p.y+=((16*this.flow)*dt));
      if((p.t>2)){
        (p.dead=true);
        continue;
      }
      for(let $i4=0,$a4=this.aliens;$i4<$a4.length;$i4++){
        let a=$a4[$i4];
        if(((!a.dead&&(Math.abs((a.x-p.x))<(p.r+14)))&&(Math.abs((a.y-p.y))<(p.r+10)))){
          if(p.mild){
            this.Taint(a);
          }else{
            this.Poison(a);
          }
        }
      }
    }
    $removeAll(this.pools,((p)=>{
      return p.dead;
    }));
  }
  Holes(dt){
    for(let $i5=0,$a5=this.holes;$i5<$a5.length;$i5++){
      let h=$a5[$i5];
      (h.t+=dt);
      (h.bite-=dt);
      if((h.t<1.1)){
        (h.y=Math.max(230,(h.y-((520*((1-(h.t/1.2))))*dt))));
      }
      let bite=(h.bite<=0);
      if(bite){
        (h.bite=0.12);
      }
      let grow=Game.Clamp((h.t*1.4),0,1),reach=330;
      if((this.rnd.NextDouble()<(dt*120))){
        let a=this.F(0,6.283),r=this.F(110,230);
        this.Sprk((h.x+(Game.Cos(a)*r)),(h.y+(Game.Sin(a)*r)),((((-Game.Cos(a))*r)*2.6)-(Game.Sin(a)*260)),((((-Game.Sin(a))*r)*2.6)+(Game.Cos(a)*260)),this.F(0.3,0.55),this.F(2,5),((this.rnd.Next(2)===0)?Game.Void:Game.Flame));
      }
      for(let i=0;(i<this.aliens.length);i++){
        let a=this.aliens[i];
        if(a.dead){
          continue;
        }
        let dx=(h.x-a.x),dy=(h.y-a.y),d=(Game.Len(dx,dy)+0.1);
        if(((d>reach)||!a.ready)){
          continue;
        }
        let k=((((430*((1-(d/reach))))*grow)*dt)*(((a.type===0)?0.5:1)));
        if((d>30)){
          (a.pullX+=(((dx/d)*Math.min(k,(d-24)))-(((dy/d)*k)*0.55)));
          (a.pullY+=(((dy/d)*Math.min(k,(d-24)))+(((dx/d)*k)*0.55)));
        }
        if((bite&&(d<105))){
          this.HitAlien(a,(0.8+(0.55*this.lv[10])),0,0);
        }
      }
      for(let $i6=0,$a6=this.bombs;$i6<$a6.length;$i6++){
        let b=$a6[$i6];
        if(b.dead){
          continue;
        }
        let dx=(h.x-b.x),dy=(h.y-b.y),d=(Game.Len(dx,dy)+0.1);
        if((d>reach)){
          continue;
        }
        let k=(((640*((1-(d/reach))))*grow)*dt);
        (b.x0+=((dx/d)*k));
        (b.y+=((dy/d)*k));
        if((d<44)){
          (b.dead=true);
          this.Sparks(b.x,b.y,4,120,Game.Void);
        }
      }
      for(let $i7=0,$a7=this.rocks;$i7<$a7.length;$i7++){
        let r=$a7[$i7];
        if((bite&&(Game.Len((r.x-h.x),(r.y-h.y))<130))){
          this.HitRock(r,2);
        }
      }
      if((((bite&&this.boss)&&(Math.abs((h.x-this.bx))<200))&&(Math.abs((h.y-this.by))<150))){
        this.HitBoss(this.BossColumn(Game.Clamp((h.x+this.F((-60),60)),(this.bx-170),(this.bx+170))),(this.by+90),(1.4+this.lv[10]));
      }
      if((h.t<h.life)){
        continue;
      }
      (h.dead=true);
      this.Blow(h.x,h.y,3,Game.Void);
      this.Blow(h.x,h.y,1.4,Game.Flame);
      this.Shake(0.7);
      (this.aberr=Math.max(this.aberr,0.7));
      this.Snd(3,0.7,0.6,h.x);
      for(let i=0;(i<this.aliens.length);i++){
        let a=this.aliens[i];
        if((!a.dead&&(Game.Len((a.x-h.x),(a.y-h.y))<180))){
          this.HitAlien(a,(7+Math.imul(6,this.lv[10])|0),(((a.x-h.x))*4),(((a.y-h.y))*4));
        }
      }
      if(((this.boss&&(Math.abs((h.x-this.bx))<230))&&(Math.abs((h.y-this.by))<190))){
        this.HitBoss(this.BossColumn(Game.Clamp(h.x,(this.bx-170),(this.bx+170))),(this.by+90),(22+Math.imul(14,this.lv[10])|0));
      }
    }
    $removeAll(this.holes,((h)=>{
      return h.dead;
    }));
  }
  Strike(){
    let hit=[];
    let p=[this.px,(this.py-56)];
    let x=this.px,y=(this.py-56);
    let jumps=(2+Math.imul(2,this.lv[11])|0);
    for(let i=0;(i<jumps);i++){
      let a=this.Nearest(x,y,((i===0)?760:270),((q)=>{
        return (!hit.includes(q)&&(q.y<this.py));
      }));
      if((a===null)){
        break;
      }
      hit.push(a);
      (x=a.x);
      (y=a.y);
      p.push(x);
      p.push(y);
    }
    let atBoss=(this.boss&&(this.by>60));
    if((hit.length===0)){
      if(atBoss){
        p.push((this.bx+this.F((-90),90)));
        p.push((this.by+30));
      }else{
        if(this.ufo){
          p.push(this.ufoX);
          p.push(122);
        }else{
          return;
        }
      }
    }
    (this.stormT=(1.5-(0.3*this.lv[11])));
    this.arcs.push(Object.assign(new Arc(),{p:new Float32Array(p),seed:this.rnd.Next(1000)}));
    this.Snd(17,0.38,this.F(0.6,0.75),this.px);
    this.Shake(0.12);
    for(let $i8=0,$a8=hit;$i8<$a8.length;$i8++){
      let a=$a8[$i8];
      this.Sparks(a.x,a.y,7,320,Game.Volt);
      this.HitAlien(a,(2.2+(1.7*this.lv[11])),0,(-300));
    }
    if((hit.length===0)){
      if(atBoss){
        this.HitBoss(this.BossColumn(p[2]),(this.by+90),(6+Math.imul(5,this.lv[11])|0));
      }else{
        this.HitUfo((4+this.lv[11]|0));
      }
    }
  }
  Birds(dt){
    for(let $i9=0,$a9=this.birds;$i9<$a9.length;$i9++){
      let b=$a9[$i9];
      (b.t+=dt);
      (b.y-=(((430+(b.t*260)))*dt));
      (b.x+=((Game.Sin((b.t*5))*60)*dt));
      (b.bite-=dt);
      if((b.y<(-150))){
        (b.dead=true);
        continue;
      }
      this.Shake(0.22);
      for(let i=0;(i<2);i++){
        if((this.rnd.NextDouble()<(dt*90))){
          this.Sprk((b.x+this.F((-105),105)),(b.y+this.F(0,52)),this.F((-50),50),this.F(80,320),this.F(0.4,0.9),this.F(3,7),((this.rnd.Next(3)===0)?Game.FireIn:Game.Flame));
        }
      }
      for(let $i10=0,$a10=this.bombs;$i10<$a10.length;$i10++){
        let q=$a10[$i10];
        if(((!q.dead&&(Math.abs((q.x-b.x))<122))&&(Math.abs((q.y-b.y))<62))){
          (q.dead=true);
          this.Sparks(q.x,q.y,4,160,Game.Flame);
        }
      }
      if((b.bite>0)){
        continue;
      }
      (b.bite=0.07);
      if((this.blasts.length<24)){
        this.blasts.push(Object.assign(new Blast(),{x:(b.x+this.F((-82),82)),y:(b.y+46),power:0.36,col:Game.Flame}));
      }
      for(let i=0;(i<this.aliens.length);i++){
        let a=this.aliens[i];
        if(((!a.dead&&(Math.abs((a.x-b.x))<134))&&(Math.abs((a.y-b.y))<64))){
          this.HitAlien(a,(2.5+(2.2*this.lv[13])),(((a.x-b.x))*3),(-500));
        }
      }
      for(let $i11=0,$a11=this.rocks;$i11<$a11.length;$i11++){
        let r=$a11[$i11];
        if(((Math.abs((r.x-b.x))<130)&&(Math.abs((r.y-b.y))<70))){
          this.HitRock(r,6);
        }
      }
      if(((this.boss&&(Math.abs((b.x-this.bx))<262))&&(Math.abs((b.y-this.by))<130))){
        this.HitBoss(this.BossColumn(Game.Clamp((b.x+this.F((-98),98)),(this.bx-175),(this.bx+175))),(this.by+90),(5+Math.imul(4,this.lv[13])|0));
      }
      if(((this.ufo&&(Math.abs((this.ufoX-b.x))<150))&&(Math.abs((122-b.y))<80))){
        this.HitUfo(4);
      }
    }
    $removeAll(this.birds,((b)=>{
      return b.dead;
    }));
  }
  get BladeCount(){
    return (1+this.lv[12]|0);
  }
  Spin(dt){
    (this.bladeA+=(dt*((3.4+(0.5*this.lv[12])))));
    (this.bladeHit-=dt);
    if(((this.lv[12]<=0)||!this.Alive)){
      return;
    }
    let cut=(this.bladeHit<=0);
    if(cut){
      (this.bladeHit=0.09);
    }
    for(let i=0;(i<this.BladeCount);i++){
      let a=(this.bladeA+((i*6.2832)/this.BladeCount)),x=(this.px+(Game.Cos(a)*112)),y=(this.py+(Game.Sin(a)*112));
      let c;
      for(let $i12=0,$a12=this.bombs;$i12<$a12.length;$i12++){
        let b=$a12[$i12];
        if((!b.dead&&(Game.Len((b.x-x),(b.y-y))<30))){
          (b.dead=true);
          this.Sparks(b.x,b.y,7,240,Game.Edge);
        }
      }
      if(!cut){
        continue;
      }
      for(let j=0;(j<this.aliens.length);j++){
        let q=this.aliens[j];
        if((!q.dead&&(Game.Len((q.x-x),(q.y-y))<58))){
          this.HitAlien(q,(2+(1.4*this.lv[12])),(Game.Cos(a)*300),(Game.Sin(a)*300));
        }
      }
      for(let $i13=0,$a13=this.rocks;$i13<$a13.length;$i13++){
        let r=$a13[$i13];
        if((Game.Len((r.x-x),(r.y-y))<(r.R+24))){
          this.HitRock(r,4);
        }
      }
      if(this.OnBoss(x,y,{get v(){return c;},set v($v){c=$v;}})){
        this.HitBoss(c,y,(3+Math.imul(2,this.lv[12])|0));
      }
    }
  }
  ArsenalLights(){
    for(let $i14=0,$a14=this.snakes;$i14<$a14.length;$i14++){
      let s=$a14[$i14];
      for(let k=0;(k<s.n);(k+=14)){
        Voxels.AddLight(s.path[Math.imul(k,2)],s.path[(Math.imul(k,2)+1|0)],130,Game.Venom.Hot(0.6));
      }
    }
    for(let $i15=0,$a15=this.holes;$i15<$a15.length;$i15++){
      let h=$a15[$i15];
      Voxels.AddLight(h.x,h.y,300,Col.Hex(14715464).Hot(1));
    }
    for(let $i16=0,$a16=this.birds;$i16<$a16.length;$i16++){
      let b=$a16[$i16];
      Voxels.AddLight(b.x,b.y,420,Game.Flame.Hot(1.7));
      Voxels.AddLight(b.x,(b.y+160),260,Game.Flame.Hot(0.9));
    }
    for(let $i17=0,$a17=this.arcs;$i17<$a17.length;$i17++){
      let a=$a17[$i17];
      for(let i=0;(i<a.p.length);(i+=2)){
        Voxels.AddLight(a.p[i],a.p[(i+1|0)],190,((a.gold?Game.Gold:Game.Volt)).Hot((1.6*((1-(a.t/0.26))))));
      }
    }
  }
  DrawPools(){
    for(let $i18=0,$a18=this.pools;$i18<$a18.length;$i18++){
      let p=$a18[$i18];
      let k=((0.62*Math.min(1,(((2-p.t))*1.4)))*Math.min(1,(p.t*6))),r=(p.r*((0.8+(0.25*Math.min(1,p.t)))));
      let f=((((p.x*7))|0)&3);
      R.Pic$1(14,f,p.x,p.y,(r*1.25),(r*1.25),(p.rot+(p.t*0.5)),Game.Venom.Hot((0.55*k)).Add());
      R.Pic$1(14,(f+1|0),p.x,p.y,(r*0.8),(r*0.8),(p.rot-(p.t*0.7)),new Col().$c0(0.1,0.75,0.3,0).Hot((0.8*k)));
      let b=((((p.t*1.7)+p.rot))%1);
      R.Pic$1(12,0,(p.x+((Game.Sin((p.rot*9))*r)*0.5)),((p.y+((Game.Cos((p.rot*5))*r)*0.4))-(b*16)),(4+(6*b)),(4+(6*b)),0,Game.Venom.Hot(1.2).A((k*((1-b)))));
    }
  }
  DrawArsenal(){
    for(let $i19=0,$a19=this.holes;$i19<$a19.length;$i19++){
      let h=$a19[$i19];
      let g=Game.Clamp((h.t*1.5),0,1),end=Game.Clamp((((h.life-h.t))*4),0,1),s=((g*((0.25+(0.75*end))))*((1+(0.05*Game.Sin((this.time*22)))))),spin=(this.time*3.4);
      R.Wave(h.x,h.y,(96*s),((-30)*s));
      R.Glow(h.x,h.y,(260*s),Col.Hex(12871724).Hot(0.3).Add());
      R.Pic$1(20,0,h.x,h.y,(178*s),(178*s),(-spin),Game.White.Hot(1.05));
      R.Pic$1(20,0,h.x,h.y,(118*s),(118*s),((-spin)*1.8),Col.Hex(16763024).Hot(1.1).Add());
      R.Disc(h.x,h.y,(40*s),new Col().$c0(0,0,0,1));
      R.Ring(h.x,h.y,(45*s),(5*s),Col.Hex(16769728).Hot(1.9));
      if((h.t>(h.life-0.18))){
        R.Glow(h.x,h.y,150,Game.White.Hot(1.5).Add());
      }
    }
    for(let $i20=0,$a20=this.snakes;$i20<$a20.length;$i20++){
      let s=$a20[$i20];
      let fade=Game.Clamp((((5-s.t))*3),0,1);
      if((fade<0.05)){
        continue;
      }
      for(let i=(s.n-1|0);(i>=1);i--){
        let u=(i/60),x=s.path[Math.imul(i,2)],y=s.path[(Math.imul(i,2)+1|0)],a=(Math.atan2((s.path[(Math.imul(i,2)-1|0)]-y),(s.path[(Math.imul(i,2)-2|0)]-x))+1.571),w=((((i<6)?(15+(i*0.8)):(20*((1-((u*u)*0.93))))))*fade);
        if(((i%5)===0)){
          R.Glow(x,y,(w*2.6),Game.Venom.Hot(0.2).Add());
        }
        if(((i%2)===0)){
          Game.Spr(17,0,x,y,w,(w*1.05),a,0,(1.05+(0.35*Game.Sin(((i*0.55)-(this.time*16))))));
        }
      }
      let ha=((s.n>2)?(Math.atan2((s.path[1]-s.path[5]),(s.path[0]-s.path[4]))+1.571):0);
      R.Glow(s.x,s.y,74,Game.Venom.Hot(0.45).Add());
      Game.Spr(16,0,s.x,s.y,(36*fade),(36*fade),ha,0,1.25);
    }
    for(let $i21=0,$a21=this.birds;$i21<$a21.length;$i21++){
      let b=$a21[$i21];
      for(let i=0;(i<9);i++){
        let u=(i/9),s=(72*((1-(u*0.55)))),k=(1-u);
        R.Pic$1(14,i,(b.x+((Game.Sin(((b.t*9)-(i*0.8)))*20)*u)),((b.y+53)+Math.imul(i,27)),s,s,((i*1.3)+(b.t*3)),Col.Mix(Game.Flame,Game.Danger,u).Hot((0.85*k)).Add());
      }
      R.Glow(b.x,b.y,230,Game.Flame.Hot(0.26).Add());
      let f=(((b.t*15))|0);
      let z=Game.White.Hot(0.72);
      R.Pic$1(18,f,b.x,b.y,156,156,(Game.Sin((b.t*5))*0.06),z);
      R.Pic$1(18,f,b.x,b.y,163,163,(Game.Sin((b.t*5))*0.06),Game.Flame.Hot(0.16).Add());
    }
    for(let $i22=0,$a22=this.arcs;$i22<$a22.length;$i22++){
      let a=$a22[$i22];
      let k=(1-(a.t/0.26));
      let q=new $Random((a.seed+(((a.t*34))|0)|0));
      for(let i=0;((i+3|0)<a.p.length);(i+=2)){
        let c=(a.gold?Game.Gold:Game.Volt);
        Game.Zigzag(q,a.p[i],a.p[(i+1|0)],a.p[(i+2|0)],a.p[(i+3|0)],((8*k)+1),k,true,c);
        Game.Zigzag(q,a.p[i],a.p[(i+1|0)],a.p[(i+2|0)],a.p[(i+3|0)],((3*k)+1),(k*0.7),false,c);
        R.Glow(a.p[(i+2|0)],a.p[(i+3|0)],(84*k),c.Hot((1.1*k)).Add());
        R.Glow(a.p[(i+2|0)],a.p[(i+3|0)],30,Game.White.Hot((1.4*k)).Add());
      }
    }
    if(((this.lv[12]>0)&&this.Alive)){
      for(let i=0;(i<this.BladeCount);i++){
        let a=(this.bladeA+((i*6.2832)/this.BladeCount)),x=(this.px+(Game.Cos(a)*112)),y=(this.py+(Game.Sin(a)*112));
        for(let j=1;(j<=14);j++){
          let p=(a-(((j-1|0))*0.075)),q=(a-(j*0.075)),k=(1-(j/15));
          R.Line$1((this.px+(Game.Cos(p)*112)),(this.py+(Game.Sin(p)*112)),(this.px+(Game.Cos(q)*112)),(this.py+(Game.Sin(q)*112)),(17*k),Game.Edge.Hot((0.75*k)).Add());
        }
        R.Glow(x,y,56,Game.Edge.Hot(0.55).Add());
        R.Pic$1(19,0,x,y,33,33,(this.time*19),Game.White.Hot(1.2));
      }
    }
  }
  static Zigzag(q,x1,y1,x2,y2,w,k,main,c){
    let dx=(x2-x1),dy=(y2-y1),l=(Game.Len(dx,dy)+0.1),ox=x1,oy=y1;
    let n=Math.max(3,(((l/24))|0));
    for(let i=1;(i<=n);i++){
      let u=(i/n),j=((i===n)?0:(((q.NextDouble()-0.5))*((main?40:74)))),x=((x1+(dx*u))-((dy/l)*j)),y=((y1+(dy*u))+((dx/l)*j));
      R.Line$1(ox,oy,x,y,(w*2.6),c.Hot((0.75*k)).Add());
      R.Line$1(ox,oy,x,y,(w*0.8),Game.White.Hot((1.9*k)).Add());
      if(main){
        R.Glow(x,y,(w*3.4),c.Hot((0.5*k)).Add());
      }
      if((main&&(q.Next(3)===0))){
        let a=(Math.atan2(dy,dx)+(((q.NextDouble()-0.5))*2.4)),r=(20+(46*q.NextDouble()));
        R.Line$0(x,y,(x+(Game.Cos(a)*r)),(y+(Game.Sin(a)*r)),(w*0.6),Game.White.Hot((1.2*k)).Add(),new Col().$c0(0,0,0,0));
      }
      (ox=x);
      (oy=y);
    }
  }
  static UniqueIcon(k,x,y,c){
    if((k===9)){
      let ox=(x-4),oy=(y+14);
      for(let i=1;(i<=12);i++){
        let ny=((y+14)-(i*2.1)),nx=(x-(Game.Sin(((i*0.75)+1))*7));
        R.Line$1(ox,oy,nx,ny,(2+(i*0.28)),c);
        (ox=nx);
        (oy=ny);
      }
      R.Disc(ox,oy,5,c);
    }else{
      if((k===10)){
        R.Ring(x,y,15,3,c);
        R.Disc(x,y,7,c);
        R.Line$1((x-18),(y+5),(x+18),(y-5),2.5,c);
      }else{
        if((k===11)){
          R.Line$1((x+5),(y-15),(x-7),(y+2),4,c);
          R.Line$1((x-7),(y+2),(x+7),(y-2),4,c);
          R.Line$1((x+7),(y-2),(x-4),(y+15),4,c);
        }else{
          if((k===12)){
            for(let i=0;(i<3);i++){
              let a=((i*2.094)+(R.Time*2));
              R.Tri((x+(Game.Cos(a)*16)),(y+(Game.Sin(a)*16)),c,(x+(Game.Cos((a+1.1))*8)),(y+(Game.Sin((a+1.1))*8)),c,(x+(Game.Cos((a-0.5))*5)),(y+(Game.Sin((a-0.5))*5)),c);
            }
          }else{
            for(let $i23=0,$a23=new Int32Array([(-1),1]);$i23<$a23.length;$i23++){
              let s=$a23[$i23];
              R.Tri(x,(y-2),c,(x+Math.imul(s,17)),(y-11),c,(x+Math.imul(s,9)),(y+5),c);
              R.Tri(x,(y-13),c,(x+Math.imul(s,5)),y,c,x,(y+14),c);
            }
          }
        }
      }
    }
  }
  static T(s){
    return s;
  }
  get Rating(){
    return ((1+(((this.lost===0)?1:0))|0)+(((this.missed<=(this.sent*0.1))?1:0))|0);
  }
  StartStage(m,p){
    (this.stage=m);
    (this.leg=0);
    (this.scene=m);
    (this.rocky=Game.Missions[m].rocks);
    if((p!==null)){
      this.Learn(p.skills);
      (this.pow*=(1+(0.1*p.falls[m])));
      (this.hurtBy=(1-(0.1*p.falls[m])));
    }
    this.StartLeg();
  }
  get Tough(){
    return ((0.27+(0.08*this.stage))+(0.09*this.leg));
  }
  StartLeg(){
    let q=Game.Missions[this.stage];
    let big=(((this.stage%3)===2)&&(this.leg===(this.legs-1|0)));
    this.Begin(((1+this.stage|0)+this.leg|0),big,((this.stage/3|0)+1|0),Game.Plan[(((Math.imul(this.stage,3)+this.leg|0))%4)],(6+(this.stage/6|0)|0),q.small,q.mid);
    if(!big){
      this.Banner(((this.leg===0)?q.name:($s(($s(("WAVE "+(((this.leg+1|0)))))+" OF "))+(this.legs))),((this.leg===0)?(((q.note!=="")?q.note:q.place)):(((this.stage%3)===2)?"The mothership is close":((this.leg===(this.legs-1|0))?"Last wave":""))),2.4);
    }
  }
  static Paint(s,scroll){
    let q=Game.Scenes[s];
    R.Place(q.kind,scroll,q.a,q.b);
    if((s===2)){
      R.World(0,800,(800+(Game.Sin((scroll*0.0004))*26)),430,0.17);
    }
  }
  static Wrecks(t,scroll){
    for(let i=0;(i<9);i++){
      let far=Game.Rand((i+3|0)),par=(0.22+(0.3*far)),span=1700,y=((((((Game.Rand((i+40|0))*span)+(scroll*par)))%span))-260),x=((-120)+(1140*Game.Rand(((i+77|0)+Math.imul(((((((Game.Rand((i+40|0))*span)+(scroll*par)))/span))|0),13)|0)))),a=((Game.Rand((i+9|0))*6.28)+((t*((Game.Rand((i+21|0))-0.5)))*0.07)),s=(95+(165*far));
      let big=((i%3)===0);
      let c=Col.Mix(new Col().$c0(0.045,0.15,0.14,1),new Col().$c0(0.075,0.105,0.115,1),far);
      if(big){
        R.Pic$1(6,((i/3|0)%5),x,y,(s*1.25),(s*0.78),a,c.Hot(1.3));
      }else{
        R.Pic$1(Fleet.Pic((i%5)),3,x,y,(s*0.8),(s*0.8),a,c.Hot(1.5));
      }
      let f=Game.Rand(((((t*7))|0)+Math.imul(i,11)|0));
      if((f>0.45)){
        R.Glow((x+((Game.Cos(a)*s)*0.3)),(y+((Game.Sin(a)*s)*0.3)),(26+(30*f)),Game.Fire.Hot((0.3*f)).Add());
      }
      R.Glow(x,y,(s*1.3),Col.Hex(1870448).Hot((0.1*((1-far)))).Add());
    }
  }
  static NodeX(i){
    let r=(i/3|0),c=(i%3);
    if(((r%2)===1)){
      (c=(2-c|0));
    }
    return ((180+Math.imul(c,270)|0)+((((r%2)===0)?0:0))|0);
  }
  static NodeY(i){
    let c=(i%3);
    return ((800-Math.imul((i/3|0),150)|0)+(((c===0)?12:((c===1)?(-16):8)))|0);
  }
  static NodeAt(x,y){
    for(let i=0;(i<15);i++){
      if((Game.Len((x-Game.NodeX(i)),((y-Game.NodeY(i))-8))<52)){
        return i;
      }
    }
    return (-1);
  }
  static OnGo(x,y){
    return ((((x>612)&&(x<848))&&(y>932))&&(y<992));
  }
  static OnSwap(x,y){
    return ((((x>612)&&(x<848))&&(y>1002))&&(y<1048));
  }
  static OnTree(x,y){
    return ((((x>612)&&(x<848))&&(y>1056))&&(y<1102));
  }
  static NodeToward(from,dx,dy){
    let best=from;
    let bd=1E+09;
    for(let i=0;(i<15);i++){
      if((i===from)){
        continue;
      }
      let x=(Game.NodeX(i)-Game.NodeX(from)),y=(Game.NodeY(i)-Game.NodeY(from)),along=((x*dx)+(y*dy)),off=(Math.abs((x*dy))+Math.abs((y*dx)));
      if((along<60)){
        continue;
      }
      let d=(along+(off*2.2));
      if((d<bd)){
        (bd=d);
        (best=i);
      }
    }
    return best;
  }
  static Star(x,y,r,rot,c){
    for(let i=0;(i<5);i++){
      let a=((rot-1.571)+(i*1.2566));
      R.Tri((x+(Game.Cos(a)*r)),(y+(Game.Sin(a)*r)),c,(x+((Game.Cos((a+0.6283))*r)*0.42)),(y+((Game.Sin((a+0.6283))*r)*0.42)),c,(x+((Game.Cos((a-0.6283))*r)*0.42)),(y+((Game.Sin((a-0.6283))*r)*0.42)),c);
    }
    R.Poly(x,y,(r*0.425),5,(rot+1.571),0,c);
  }
  static MapBackdrop(t){
    R.Place(14,(t*6),Col.Hex(13129983),Col.Hex(2907391));
    (R.OpenSky=false);
  }
  static MapScene(p,sel,t,sx,sy){
    Voxels.Lights.length=0;
    let open=p.Open;
    for(let i=0;((i+1|0)<15);i++){
      let x0=Game.NodeX(i),y0=Game.NodeY(i),x1=Game.NodeX((i+1|0)),y1=Game.NodeY((i+1|0)),bow=(((i%3)===2)?(((x0>450)?74:(-74))):0),lift=(((i%3)===2)?0:((((i%2)===0)?(-16):16)));
      let flown=(p.stars[i]>0);
      let c=Game.GuideCol[(((i+1|0))/3|0)];
      let ox=x0,oy=y0;
      for(let j=1;(j<=22);j++){
        let u=(j/22),b=((4*u)*((1-u))),x=((x0+(((x1-x0))*u))+(bow*b)),y=((y0+(((y1-y0))*u))+(lift*b));
        if(flown){
          let run=(((((u*1)-(t*0.45))+(i*0.3)))%1);
          if((run<0)){
            run++;
          }
          let g=Math.pow(run,6);
          R.Line$1(ox,oy,x,y,9,c.Hot((0.16+(0.5*g))).Add());
          R.Line$1(ox,oy,x,y,2.4,c.Hot((0.9+(1*g))));
        }else{
          if(((j%2)===0)){
            R.Line$1(ox,oy,x,y,2,Col.Hex(9213608).A(0.42));
          }
        }
        (ox=x);
        (oy=y);
      }
    }
    for(let i=0;(i<15);i++){
      let x=Game.NodeX(i),y=Game.NodeY(i),r=(((i%3)===2)?31:25);
      let can=(i<=open),done=(p.stars[i]>0);
      let q=Game.Scenes[i];
      let a=(can?q.a:Col.Hex(3817804)),b=(can?q.b:Col.Hex(2106926));
      R.Glow(x,y,(r*2.1),new Col().$c0(0,0,0,0.7));
      if(can){
        R.Glow(x,y,(r*2.6),a.Hot((done?0.32:(0.42+(0.18*Game.Sin((t*4)))))).Add());
      }
      R.Disc(x,y,r,b.Hot((can?0.42:0.8)));
      R.Glow((x-(r*0.24)),(y-(r*0.26)),(r*0.92),Col.Mix(a,Game.White,0.15).Hot((can?1.15:0.4)).A(0.95));
      R.Glow((x+(r*0.42)),(y+(r*0.46)),(r*0.72),new Col().$c0(0,0,0,0.55));
      R.Ring(x,y,(r+1.5),2,((can?Col.Mix(a,Game.White,0.55):Col.Hex(6976642))).A(0.95));
      if(((i%3)===2)){
        R.Arc(x,y,(r+8),2,(0.3+(t*0.3)),2.2,((can?Game.Danger:Col.Hex(6976642))).Hot((can?1.3:1)));
        R.Arc(x,y,(r+8),2,(3.44+(t*0.3)),2.2,((can?Game.Danger:Col.Hex(6976642))).Hot((can?1.3:1)));
      }
      if(((i===open)&&!done)){
        let u=(((t*0.8))%1);
        R.Ring(x,y,((r+6)+(30*u)),2.4,Game.Cream.Hot((1-u)).Add());
      }
      if((i===sel)){
        for(let j=0;(j<4);j++){
          let g=((j*1.571)+0.785),d=((r+17)+(3*Game.Sin((t*5))));
          R.Arc(x,y,d,3,(g-0.32),0.64,Game.Amber.Hot(1.3));
        }
      }
    }
    R.Glow(sx,sy,50,Game.Jet.Hot(0.25).Add());
    Game.ShipAt(p.ship,sx,sy,(Game.Sin((t*1.7))*0.15),t,0.8,0.42);
  }
  static Band(y0,y1,a){
    let k=new Col().$c0(0.01,0.01,0.024,1).A(a),z=new Col().$c0(0,0,0,0);
    R.Quad((-1600),(y0-70),2500,(y0-70),2500,y0,(-1600),y0,z,k);
    R.Quad((-1600),y0,2500,y0,2500,y1,(-1600),y1,k,k);
    R.Quad((-1600),y1,2500,y1,2500,(y1+70),(-1600),(y1+70),k,z);
  }
  static MapText(p,sel,t,go,swap,tree){
    let dim=Col.Hex(11845065);
    let open=p.Open;
    R.Text("GALAXY MAP",40,24,54,Game.Cream,(-1));
    let tot=($s(((p.Total)+" / "))+(45));
    Game.Star((834-R.Width(tot,27)),55,16,0,Col.Hex(16765514));
    R.Text(tot,860,40,27,Game.Cream,1);
    for(let r=0;(r<Game.Sectors.length);r++){
      let on=(Math.imul(r,3)<=open);
      let y=((800-Math.imul(r,150)|0)-73|0);
      let right=((r===1)||(r===3));
      R.Text(Game.Sectors[r],(right?860:40),y,19,(on?Game.GuideCol[r]:Col.Hex(8292502)),(right?1:(-1)));
    }
    for(let i=0;(i<15);i++){
      let x=Game.NodeX(i),y=Game.NodeY(i),r=(((i%3)===2)?31:25);
      let can=(i<=open);
      if(can){
        let w=R.Width(Game.Missions[i].name,17);
        R.Rect(((x-(w/2))-7),((y+r)+11),(w+14),22,Game.Ink.A(0.62));
        R.Text(Game.Missions[i].name,x,((y+r)+13),17,((i===sel)?Game.Amber:Game.Cream),0);
      }else{
        R.Rect((x-8),(y-3),16,13,dim);
        R.Arc(x,(y-4),6.5,2.6,3.1416,3.1416,dim);
      }
      if((p.stars[i]>0)){
        for(let s=0;(s<3);s++){
          Game.Star((x+Math.imul(((s-1|0)),19)),((y+4)-Math.imul(Math.abs((s-1|0)),(-2))),8.5,0,((s<p.stars[i])?Col.Hex(16765514):Game.Ink.A(0.75)));
        }
      }
    }
    let q=Game.Missions[sel];
    let g=(sel/3|0);
    let ok=(sel<=open);
    R.Rect(40,906,820,242,Game.Ink.A(0.88));
    R.Rect(40,906,5,242,Game.GuideCol[g]);
    let nm=(ok?q.name:"LOCKED");
    let nz=Math.min(40,(20800/Math.max(1,R.Width(nm,40))));
    R.Text(nm,66,(922+(((40-nz))/2)),nz,(ok?Game.Cream:dim),(-1));
    R.Text((ok?q.place:($s(("Clear "+$s(Game.Missions[open].name)))+" first")),68,974,21,Game.GuideCol[g],(-1));
    R.Text((((sel%3)===2)?"2 waves and a mothership":"3 waves"),68,1004,20,dim,(-1));
    if((p.best[sel]>0)){
      R.Text(("Best "+$s($fmt((Math.trunc(p.best[sel])),"N0"))),316,1004,20,Game.Mint,(-1));
    }
    for(let s=0;(s<3);s++){
      Game.Star((536+Math.imul(((s-1|0)),32)|0),988,13,0,((s<p.stars[sel])?Col.Hex(16765514):Col.Hex(2897216)));
    }
    R.Text("You start every mission with one gun and",68,1052,19,dim,(-1));
    R.Text("pick up new weapons as you clear the waves.",68,1078,19,dim,(-1));
    R.Text("Enemy HP",68,1112,18,dim,(-1));
    for(let i=0;(i<15);i++){
      R.Rect((194+Math.imul(i,16)|0),1112,12,15,((i<=sel)?Col.Mix(Game.Mint,Game.Danger,(i/14)):Col.Hex(2304820)));
    }
    let gc=(ok?((go?Game.Amber.Hot(1.1):Game.Amber)):Col.Hex(2765372));
    R.Rect(612,932,236,60,gc);
    R.Text((ok?"START":"LOCKED"),730,945,31,(ok?Game.Ink:dim),0);
    R.Rect(612,1002,236,46,(swap?Col.Hex(3424334):Col.Hex(2304821)));
    R.Text("Change ship (C)",730,1014,21,Game.Cream,0);
    let ready=p.AnyBuy;
    let sk=Col.Hex(16765514);
    R.Rect(612,1056,236,46,(tree?Col.Hex(3424334):Col.Hex(2304821)));
    if(ready){
      R.Frame(612,1056,236,46,2,sk.A((0.55+(0.45*Game.Sin((t*5))))));
    }
    R.Text(("Skill tree (T)"+$s((((p.Points>0)?(":  "+(p.Points)):"")))),730,1068,21,(ready?sk:Game.Cream),0);
    R.Text("Arrows to choose, Enter to start, Esc for the title. You can also click.",450,1164,18,dim,0);
  }
  static Letters(s){
    let n=0;
    for(let $i24=0,$a24=s;$i24<$a24.length;$i24++){
      let l=$a24[$i24];
      (n+=l.length);
    }
    return n;
  }
  static BriefScene(m,p,t,since,after){
    Voxels.Lights.length=0;
    if((m===4)){
      Game.Wrecks(t,(t*200));
    }
    Game.Stars(t,(t*200),1.3);
    if(after){
      Game.Band(130,400,0.52);
      Game.Band(790,930,0.6);
    }else{
      Game.Band(240,396,0.55);
    }
    let u=(1-Math.pow((1-Game.Clamp((since/1.2),0,1)),3)),y=(1360-(((after?248:400))*u));
    R.Glow(450,y,170,new Col().$c0(0,0,0,0.5));
    Game.ShipAt(p.ship,(450+(Game.Sin((t*0.8))*24)),(y+(Game.Sin((t*2))*7)),(Game.Sin(((t*0.8)+1.6))*0.1),t,1.6,(after?0.8:1.35));
  }
  static BriefText(m,shown,t,level,quiet){
    let q=Game.Missions[m];
    let g=(m/3|0);
    R.Text(($s(($s(Game.Sectors[g])+"     MISSION "))+(((m+1|0)))),450,232,24,Game.GuideCol[g],0);
    let z=Math.min(84,(67200/Math.max(1,R.Width(q.name,84))));
    R.Text(q.name,450,(268+(((84-z))/2)),z,Game.Cream,0);
    R.Text(q.place,450,370,25,Game.Cream,0);
    Game.Panel("INCOMING CALL",Game.Guides[g],Game.GuideCol[g],q.brief,27,shown,t,level,false);
    R.Text("Space to launch now     Esc for the map",876,1166,18,Game.Cream,1);
  }
  static ClearText(m,g,stars,points,won,best,shown,t,since,level,hot){
    let s=(m/3|0);
    R.Text("MISSION COMPLETE",450,130,78,Game.Cream,0);
    R.Text(Game.Missions[m].name,450,226,27,Game.GuideCol[s],0);
    for(let i=0;(i<3);i++){
      let k=Game.Clamp(((((since-0.35)-(i*0.32)))*5),0,1),r=(46*(((i<stars)?(1+((0.6*((1-k)))*(((k>0)?1:0)))):1)));
      let x=(450+Math.imul(((i-1|0)),124)),y=(350-(((i===1)?14:0))|0);
      Game.Star(x,y,50,0,Game.Ink.A(0.75));
      Game.Star(x,y,44,0,Col.Hex(3752526));
      if(((i<stars)&&(k>0))){
        Game.Star(x,y,r,0,Col.Hex(16765514).A(k));
      }
    }
    Game.Panel("INCOMING CALL",Game.Guides[s],Game.GuideCol[s],Game.Missions[m].after,27,shown,t,level,false);
    let what=["Mission cleared",((g.lost===0)?"No ships lost":((g.lost)+$s((((g.lost===1)?" ship lost":" ships lost"))))),(((((100*((1-(g.missed/Math.max(1,g.sent))))))|0))+"% shot down (90% for a star)")];
    let ok=[true,(g.lost===0),(g.missed<=(g.sent*0.1))];
    for(let i=0;(i<3);i++){
      Game.Star(262,(790+Math.imul(i,40)|0),11,0,(ok[i]?Col.Hex(16765514):Col.Hex(4871523)));
      R.Text(what[i],290,(778+Math.imul(i,40)|0),24,(ok[i]?Game.Cream:Col.Hex(11845065)),(-1));
    }
    R.Text(($s(((best?"New best score ":"Score ")))+$s($fmt((Math.trunc(g.score)),"N0"))),450,((points>0)?896:904),27,(best?Game.Mint:Game.Amber),0);
    if((points>0)){
      R.Text(($s(("+"+(points)))+$s((((points===1)?" skill point":" skill points")))),450,930,24,Col.Hex(16765514),0);
    }
    if((won>=0)){
      R.Text(("NEW SHIP:  "+$s(Fleet.Name[won])),450,1046,34,Fleet.Bolt[won],0);
    }
    R.Rect(300,968,300,62,(hot?Game.Amber.Hot(1.1):Game.Amber));
    R.Text("CONTINUE",450,981,33,Game.Ink,0);
  }
  static EndBackdrop(t){
    R.Place(0,((t*14)+200),Col.Hex(16726668),Col.Hex(3817712));
    R.World(0,450,1420,760,0.17);
  }
  static EndScene(p,t,since){
    Voxels.Lights.length=0;
    Game.Stars(t,(t*40),1);
    for(let i=0;(i<7);i++){
      let u=((((since*0.45)+(i*0.37)))%1.7);
      let q=(((((since*0.45)+(i*0.37)))|0)/1|0);
      if((u>1)){
        continue;
      }
      let x=(70+(760*Game.Rand((Math.imul(i,7)+Math.imul(((((((since*0.45)+(i*0.37)))/1.7))|0),3)|0)))),y=(170+(330*Game.Rand((Math.imul(i,3)+Math.imul(((((((since*0.45)+(i*0.37)))/1.7))|0),5)|0)))),k=(((1-u))*((1-u)));
      let c=Game.DropCol[(((Math.imul(i,5)+Math.imul(((((((since*0.45)+(i*0.37)))/1.7))|0),3)|0))%Game.DropCol.length)];
      R.Glow(x,y,150,c.Hot((0.5*k)).Add());
      for(let j=0;(j<20);j++){
        let a=((j*0.314)+i),r=((150*Math.sqrt(u))*((((j%2)===0)?1:0.66)));
        R.Line$0((x+((Game.Cos(a)*r)*0.8)),((y+((Game.Sin(a)*r)*0.8))+((50*u)*u)),(x+(Game.Cos(a)*r)),((y+(Game.Sin(a)*r))+((50*u)*u)),3,c.Hot((1.6*k)).A(0),c.Hot((1.9*k)).Add());
      }
    }
    for(let i=0;(i<5);i++){
      let s=(((p.ship+(((i<2)?(i+1|0):((i===2)?0:i)))|0))%8);
      let x=(450+Math.imul(((i-2|0)),142)),y=((965+Math.imul(Math.abs((i-2|0)),44)|0)+(Game.Sin(((t*1.8)+i))*7));
      Game.ShipAt(s,x,y,(Game.Sin(((t*0.9)+i))*0.08),t,1.3,((i===2)?1.05:0.72));
    }
    Game.Band(450,800,0.55);
  }
  static EndText(p,since){
    R.Text("NEW HAVEN IS SAFE",450,440,80,Game.Cream,0);
    for(let i=0;(i<Game.EndLines.length);i++){
      R.Text(Game.EndLines[i],450,(560+Math.imul(i,36)|0),25,(((i===(Game.EndLines.length-1|0))?Game.Amber:Game.Cream)).A(Game.Clamp(((since*0.9)-(i*0.8)),0,1)),0);
    }
    let sum=0;
    for(let $i25=0,$a25=p.best;$i25<$a25.length;$i25++){
      let d=$a25[$i25];
      (sum+=d);
    }
    R.Text(($s(($s(($s(($s(((p.Total)+" of "))+(45)))+" stars     "))+$s($fmt((Math.trunc(sum)),"N0"))))+" points"),450,788,26,Game.Mint,0);
    if((since>2)){
      R.Text("Press Enter to go back to the map. Replay any mission for more stars.",450,1150,20,Game.Cream,0);
    }
  }
  get Force(){
    return (1+(0.07*Math.min(20,this.wave)));
  }
  get DartCount(){
    return this.darts.length;
  }
  get DroneCount(){
    return ((this.ship===7)?Math.min(5,(2+this.lv[18]|0)):((this.lv[18]>0)?(1+this.lv[18]|0):0));
  }
  Touch(a,strong){
    {
      switch(this.ship){
        case 0:
          if((a.burn<=0)){
            (a.burnHit=0.2);
          }
          (a.burn=Math.max(a.burn,(strong?4:2.6)));
          break;
        case 1:
          if((!strong&&((++this.strikes%4)===0))){
            this.Jump(a,2,1.1);
          }
          break;
        case 2:
          this.Chill(a,(strong?5:1));
          break;
        case 3:
          if(strong){
            break;
          }
          this.Flash(a.x,a.y,1.3);
          for(let i=0;(i<this.aliens.length);i++){
            let b=this.aliens[i];
            if((((b!==a)&&!b.dead)&&(Game.Len((b.x-a.x),(b.y-a.y))<96))){
              this.HitAlien(b,0.7,(((b.x-a.x))*2),(((b.y-a.y))*2));
            }
          }
          break;
        case 5:
          this.Taint(a);
          break;
      }
    }
  }
  Taint(a){
    if((a.tox<=0)){
      (a.toxHit=0.1);
      (a.mild=true);
    }
    (a.tox=Math.max(a.tox,2.4));
  }
  Chill(a,n){
    (a.chill=2);
    if((a.dead||(a.frost>0))){
      return;
    }
    (a.cold+=n);
    if((a.cold<(((a.type===0)?12:5)))){
      return;
    }
    (a.cold=0);
    (a.frost=1.25);
    this.Sparks(a.x,a.y,9,240,Game.Rime);
    this.Snd(17,0.16,this.F(1.5,1.8),a.x);
  }
  Jump(from,jumps,dmg){
    let hit=[from];
    let p=[from.x,from.y];
    let x=from.x,y=from.y;
    for(let i=0;(i<jumps);i++){
      let a=this.Nearest(x,y,250,((q)=>{
        return !hit.includes(q);
      }));
      if((a===null)){
        break;
      }
      hit.push(a);
      (x=a.x);
      (y=a.y);
      p.push(x);
      p.push(y);
    }
    if((hit.length<2)){
      return;
    }
    this.arcs.push(Object.assign(new Arc(),{p:new Float32Array(p),seed:this.rnd.Next(1000),gold:true}));
    this.Snd(17,0.14,this.F(0.9,1.1),from.x);
    for(let i=1;(i<hit.length);i++){
      this.Sparks(hit[i].x,hit[i].y,5,260,Game.Gold);
      this.HitAlien(hit[i],dmg,0,(-200));
    }
  }
  Aftermath(a){
    if(((this.ship===0)&&(a.burn>0))){
      this.embers.push(Object.assign(new Blast(),{x:a.x,y:a.y,power:((a.type===0)?1.4:0.8)}));
    }else{
      if((((this.ship===5)&&(a.tox>0))&&(this.pools.length<60))){
        this.pools.push(Object.assign(new Pool(),{x:a.x,y:a.y,r:46,rot:this.F(0,6),mild:true}));
      }else{
        if(((this.ship===6)&&this.Alive)){
          (this.hp=Math.min(this.MaxHp,(this.hp+0.8)));
        }
      }
    }
  }
  ElementStep(dt){
    for(let i=0;(i<this.aliens.length);i++){
      let a=this.aliens[i];
      if(a.dead){
        continue;
      }
      (a.chill-=dt);
      if(((a.chill>0)&&(this.rnd.NextDouble()<(dt*6)))){
        this.Sprk((a.x+this.F((-26),26)),(a.y+this.F((-18),18)),this.F((-12),12),this.F(10,60),this.F(0.4,0.8),this.F(2,4),Game.Rime);
      }
      if((a.burn<=0)){
        continue;
      }
      (a.burn-=dt);
      (a.burnHit-=dt);
      if((this.rnd.NextDouble()<(dt*26))){
        this.Sprk((a.x+this.F((-26),26)),(a.y+this.F((-16),16)),this.F((-20),20),this.F((-160),(-50)),this.F(0.25,0.6),this.F(3,6),((this.rnd.Next(3)===0)?Game.FireIn:Game.Flame));
      }
      if((a.burnHit<=0)){
        (a.burnHit=0.25);
        this.Nip(a,0.32);
      }
    }
    if((this.embers.length>0)){
      let now=Array.from(this.embers);
      this.embers.length=0;
      for(let $i26=0,$a26=now;$i26<$a26.length;$i26++){
        let e=$a26[$i26];
        this.Blow(e.x,e.y,e.power,Game.Flame);
        for(let i=0;(i<this.aliens.length);i++){
          let a=this.aliens[i];
          if((a.dead||(Game.Len((a.x-e.x),(a.y-e.y))>100))){
            continue;
          }
          this.HitAlien(a,1.1,(((a.x-e.x))*2),(((a.y-e.y))*2));
          if(!a.dead){
            this.Touch(a,false);
          }
        }
      }
    }
    (this.powerT-=(dt*this.rate));
    if(((((((((this.powerT<=0)&&this.fire)&&this.Alive)&&(this.enterT<=0))&&(this.clearT===0))&&(this.intro>1.4))&&(this.megaT<=0))&&((((this.AnyAlien()!==null)||((this.boss&&(this.by>60))))||this.ufo)))){
      (this.powerT=Fleet.Wait[this.ship]);
      this.Powers++;
      this.Unleash();
    }
    for(let i=0;(i<this.darts.length);i++){
      let d=this.darts[i];
      (d.t+=dt);
      (d.bite-=dt);
      if((d.t>d.life)){
        (d.dead=true);
      }
      if((!d.dead&&(d.t>0))){
        this.DartStep(d,dt);
      }
    }
    $removeAll(this.darts,((d)=>{
      return d.dead;
    }));
  }
  Throw(x,y,ang,life,n){
    let d=Object.assign(new Dart(),{kind:this.ship,x:x,y:y,x0:this.px,y0:this.py,ang:ang,life:life,n:n});
    this.darts.push(d);
    return d;
  }
  Unleash(){
    {
      switch(this.ship){
        case 0:
          for(let i=0;(i<5);i++){
            this.Throw((this.px+Math.imul(((i-2|0)),16)),(this.py-46),((-1.571)+(((i-2|0))*0.27)),2.2,i);
          }
          this.Snd(4,0.35,0.7,this.px);
          this.Shake(0.2);
          break;
        case 1:
          {
            let done=[];
            for(let i=0;(i<4);i++){
              let a=null;
              for(let k=0;((k<8)&&(a===null));k++){
                (a=this.AnyAlien());
                if(((a!==null)&&done.includes(a))){
                  (a=null);
                }
              }
              if((a===null)){
                break;
              }
              done.push(a);
              this.Bolt$0(a.x,a.y);
              this.HitAlien(a,(2.6*this.Force),0,200);
              if(!a.dead){
                this.Jump(a,1,1.2);
              }
            }
            if((this.boss&&(this.by>60))){
              for(let i=0;(i<3);i++){
                let x=(this.bx+this.F((-130),130));
                this.Bolt$0(x,this.by);
                this.HitBoss(this.BossColumn(x),(this.by+90),(2.6*this.Force));
              }
            }else{
              if(((done.length===0)&&this.ufo)){
                this.Bolt$0(this.ufoX,122);
                this.HitUfo(4);
              }
            }
            this.Snd(17,0.5,0.45,this.px);
            this.Shake(0.35);
            (this.aberr=Math.max(this.aberr,0.25));
            break;
          }
        case 2:
          for(let i=0;(i<6);i++){
            this.Throw(this.px,this.py,((-1.571)+(((((i%2)===0)?(-1):1))*((0.42+((i/2|0)*0.44))))),3,i);
          }
          this.Snd(17,0.34,0.62,this.px);
          this.Snd(5,0.16,1.9,this.px);
          break;
        case 3:
          for(let i=0;(i<2);i++){
            this.Throw((this.px+Math.imul(((Math.imul(i,2)-1|0)),40)),(this.py-50),((-1.571)+(((Math.imul(i,2)-1|0))*0.16)),2.6,i);
          }
          this.Snd(16,0.32,0.55,this.px);
          this.Shake(0.3);
          break;
        case 4:
          for(let i=0;(i<2);i++){
            this.Throw(this.px,this.py,0,1.7,i);
          }
          this.Snd(17,0.3,0.5,this.px);
          break;
        case 5:
          this.Throw(this.px,(this.py-30),0,3,0);
          this.Snd(16,0.26,0.8,this.px);
          break;
        case 6:
          this.Throw(this.px,(this.py-90),(-1.571),1.6,0);
          this.Snd(19,0.5,0.8,this.px);
          this.Snd(15,0.3,0.6,this.px);
          this.Shake(0.3);
          break;
        case 7:
          for(let i=0;(i<8);i++){
            this.Throw((this.px+this.F((-30),30)),(this.py+this.F((-10),20)),((-1.571)+(((i-3.5))*0.62)),3.4,i);
          }
          this.Snd(4,0.28,1.7,this.px);
          break;
      }
    }
  }
  Bolt$0(x,y){
    let m=(x+this.F((-60),60));
    this.arcs.push(Object.assign(new Arc(),{p:new Float32Array([(x+this.F((-110),110)),(-40),m,(y*0.5),x,y]),seed:this.rnd.Next(1000),gold:true}));
    this.Blow(x,y,0.5,Game.Gold);
  }
  Hunt(d,turn,dt){
    if(((d.target!==null)&&((d.target.dead||d.hit.includes(d.target))))){
      (d.target=null);
    }
    if((d.target===null)){
      let bd=1E+09;
      for(let $i27=0,$a27=this.aliens;$i27<$a27.length;$i27++){
        let a=$a27[$i27];
        if((((a.dead||(a.y<0))||(a.y>1160))||d.hit.includes(a))){
          continue;
        }
        let q=Game.Len((a.x-d.x),(a.y-d.y));
        for(let $i28=0,$a28=this.darts;$i28<$a28.length;$i28++){
          let o=$a28[$i28];
          if(((o!==d)&&(o.target===a))){
            (q+=420);
          }
        }
        if((q<bd)){
          (bd=q);
          (d.target=a);
        }
      }
    }
    if((((d.target===null)&&!this.boss)&&!this.ufo)){
      return false;
    }
    let tx=((d.target!==null)?d.target.x:(this.boss?(this.bx+((((d.n%4)-1.5))*70)):this.ufoX)),ty=((d.target!==null)?d.target.y:(this.boss?this.by:122)),w=(Math.atan2((ty-d.y),(tx-d.x))-d.ang);
    while((w>3.141592653589793)){
      (w-=6.2832);
    }
    while((w<(-3.141592653589793))){
      (w+=6.2832);
    }
    (d.ang+=Game.Clamp(w,((-turn)*dt),(turn*dt)));
    return true;
  }
  Fly(d,speed,dt){
    (d.x+=((Game.Cos(d.ang)*speed)*dt));
    (d.y+=((Game.Sin(d.ang)*speed)*dt));
    if(((((d.x<(-90))||(d.x>990))||(d.y<(-110)))||(d.y>1290))){
      (d.dead=true);
    }
  }
  Bump(d,reach){
    let c;
    for(let $i29=0,$a29=this.aliens;$i29<$a29.length;$i29++){
      let a=$a29[$i29];
      if(((!a.dead&&(Game.Len((a.x-d.x),(a.y-d.y))<(reach+(((a.type===0)?14:0)))))&&!d.hit.includes(a))){
        (d.target=a);
        return 1;
      }
    }
    for(let $i30=0,$a30=this.rocks;$i30<$a30.length;$i30++){
      let r=$a30[$i30];
      if((!r.dead&&(Game.Len((r.x-d.x),(r.y-d.y))<(r.R+8)))){
        return 2;
      }
    }
    return ((this.OnBoss(d.x,d.y,{get v(){return c;},set v($v){c=$v;}})||((this.ufo&&(Game.Len((this.ufoX-d.x),(122-d.y))<54))))?2:0);
  }
  Burst(d,r,dmg,power,c){
    (d.dead=true);
    this.Blow(d.x,d.y,power,c);
    this.Area(d.x,d.y,r,dmg,2.5);
    for(let i=0;(i<this.aliens.length);i++){
      let a=this.aliens[i];
      if((!a.dead&&(Game.Len((a.x-d.x),(a.y-d.y))<(r+18)))){
        this.Touch(a,true);
      }
    }
  }
  DartStep(d,dt){
    let bite=(d.bite<=0);
    {
      switch(d.kind){
        case 0:
          this.Hunt(d,2.4,dt);
          this.Fly(d,(520+(260*d.t)),dt);
          if((this.rnd.NextDouble()<(dt*60))){
            this.Sprk((d.x+this.F((-9),9)),(d.y+this.F((-9),9)),(((-Game.Cos(d.ang))*140)+this.F((-50),50)),(((-Game.Sin(d.ang))*140)+this.F((-50),50)),this.F(0.3,0.6),this.F(3,6),Game.Flame);
          }
          if((this.Bump(d,38)>0)){
            this.Burst(d,84,(1.7*this.Force),0.9,Game.Flame);
            this.Snd(2,0.22,0.6,d.x);
          }
          break;
        case 2:
          {
            if((d.t<(0.34+(d.n*0.04)))){
              let o=(128*((1-Math.exp(((-9)*d.t))))),a=((-1.571)+(((((d.n%2)===0)?(-1):1))*((0.42+((d.n/2|0)*0.44)))));
              (d.x=(this.px+(Game.Cos(a)*o)));
              (d.y=(this.py+(Game.Sin(a)*o)));
              (d.ang=a);
              break;
            }
            if(!d.back){
              (d.back=true);
              this.Snd(17,0.1,this.F(1.7,2.1),d.x);
            }
            this.Hunt(d,7,dt);
            this.Fly(d,1080,dt);
            if((this.rnd.NextDouble()<(dt*95))){
              this.Sprk(((d.x-(Game.Cos(d.ang)*30))+this.F((-8),8)),((d.y-(Game.Sin(d.ang)*30))+this.F((-8),8)),(((-Game.Cos(d.ang))*110)+this.F((-50),50)),(((-Game.Sin(d.ang))*110)+this.F((-50),50)),this.F(0.35,0.8),this.F(2,4.5),((this.rnd.Next(2)===0)?Game.White:Game.Rime));
            }
            let h=this.Bump(d,40);
            if((h===1)){
              let a=d.target;
              d.hit.push(a);
              this.HitAlien(a,(2.1*this.Force),(Game.Cos(d.ang)*400),(Game.Sin(d.ang)*400));
              if(!a.dead){
                this.Touch(a,true);
              }
              this.Shards(a.x,a.y);
              if((d.hit.length>1)){
                (d.dead=true);
              }
              (d.target=null);
            }else{
              if((h===2)){
                this.Shards(d.x,d.y);
                this.Area(d.x,d.y,24,(2.1*this.Force),0);
                (d.dead=true);
              }
            }
            break;
          }
        case 3:
          {
            this.Hunt(d,1.3,dt);
            this.Fly(d,(330+(420*d.t)),dt);
            if((this.rnd.NextDouble()<(dt*50))){
              this.Sprk((d.x+this.F((-12),12)),(d.y+this.F((-12),12)),this.F((-40),40),this.F(60,200),this.F(0.3,0.7),this.F(3,6),Game.Amber);
            }
            if((this.Bump(d,46)===0)){
              break;
            }
            this.Burst(d,138,(2.9*this.Force),2.2,Game.Amber);
            for(let $i31=0,$a31=this.bombs;$i31<$a31.length;$i31++){
              let b=$a31[$i31];
              if((!b.dead&&(Game.Len((b.x-d.x),(b.y-d.y))<210))){
                (b.dead=true);
                this.Sparks(b.x,b.y,4,140,Game.Gold);
              }
            }
            this.Shake(0.5);
            this.Snd(3,0.4,0.7,d.x);
            break;
          }
        case 4:
          {
            let u=(d.t/d.life),s=(Math.imul(d.n,2)-1|0);
            if(((u>0.5)&&!d.back)){
              (d.back=true);
              d.hit.length=0;
            }
            (d.x=(((d.x0+(((this.px-d.x0))*u))+((s*Game.Sin((u*6.2832)))*190))+((s*Game.Sin((u*3.1416)))*90)));
            (d.y=((d.y0+(((this.py-d.y0))*u))-(Game.Sin((u*3.1416))*740)));
            (d.ang+=((dt*17)*s));
            for(let $i32=0,$a32=this.bombs;$i32<$a32.length;$i32++){
              let b=$a32[$i32];
              if((!b.dead&&(Game.Len((b.x-d.x),(b.y-d.y))<60))){
                (b.dead=true);
                this.Sparks(b.x,b.y,5,160,Game.Shade);
              }
            }
            for(let i=0;(i<this.aliens.length);i++){
              let a=this.aliens[i];
              if(((a.dead||d.hit.includes(a))||(Game.Len((a.x-d.x),(a.y-d.y))>72))){
                continue;
              }
              d.hit.push(a);
              this.HitAlien(a,(1.9*this.Force),(s*200),(-200));
              this.Sparks(a.x,a.y,8,320,Game.Shade);
            }
            if(bite){
              (d.bite=0.14);
              let c;
              for(let $i33=0,$a33=this.rocks;$i33<$a33.length;$i33++){
                let r=$a33[$i33];
                if((Game.Len((r.x-d.x),(r.y-d.y))<(r.R+46))){
                  this.HitRock(r,3);
                }
              }
              if(this.OnBoss(d.x,d.y,{get v(){return c;},set v($v){c=$v;}})){
                this.HitBoss(c,d.y,(1.6*this.Force));
              }
              if((this.ufo&&(Game.Len((this.ufoX-d.x),(122-d.y))<80))){
                this.HitUfo(2);
              }
            }
            break;
          }
        case 5:
          (d.y-=(((300+(260*d.t)))*dt));
          (d.r=Math.min(440,(90+(420*d.t))));
          if((d.y<(-120))){
            (d.dead=true);
            break;
          }
          if((this.rnd.NextDouble()<(dt*90))){
            this.Sprk((d.x+this.F((-d.r),d.r)),(d.y+this.F(0,50)),this.F((-20),20),this.F(20,140),this.F(0.4,0.8),this.F(3,6),Game.Acid);
          }
          for(let i=0;(i<this.aliens.length);i++){
            let a=this.aliens[i];
            let dx=(((a.x-d.x))/d.r);
            if((((a.dead||(Math.abs(dx)>1.04))||(Math.abs(((a.y-d.y)-(((dx*dx)*d.r)*0.3)))>46))||d.hit.includes(a))){
              continue;
            }
            d.hit.push(a);
            this.HitAlien(a,(1.5*this.Force),0,(-300));
            if(!a.dead){
              this.Touch(a,true);
            }
          }
          if(bite){
            (d.bite=0.1);
            for(let $i34=0,$a34=this.rocks;$i34<$a34.length;$i34++){
              let r=$a34[$i34];
              if(((Math.abs((r.x-d.x))<d.r)&&(Math.abs((r.y-d.y))<60))){
                this.HitRock(r,1.5);
              }
            }
            if(((this.boss&&(Math.abs((d.x-this.bx))<(180+d.r)))&&(Math.abs((d.y-this.by))<80))){
              this.HitBoss(this.BossColumn(Game.Clamp((d.x+this.F((-d.r),d.r)),(this.bx-165),(this.bx+165))),(this.by+90),(1.3*this.Force));
            }
            if(((this.ufo&&(Math.abs((this.ufoX-d.x))<d.r))&&(Math.abs((122-d.y))<50))){
              this.HitUfo(1.5);
            }
          }
          break;
        case 6:
          (d.y-=(1450*dt));
          if((d.y<(-190))){
            (d.dead=true);
            break;
          }
          for(let i=0;(i<2);i++){
            this.Sprk((d.x+this.F((-20),20)),(d.y+this.F(40,120)),this.F((-160),160),this.F(60,260),this.F(0.25,0.55),this.F(2,5),((this.rnd.Next(3)===0)?Game.White:Game.Blood));
          }
          for(let i=0;(i<this.aliens.length);i++){
            let a=this.aliens[i];
            if((((a.dead||d.hit.includes(a))||(Math.abs((a.x-d.x))>92))||(Math.abs((a.y-d.y))>110))){
              continue;
            }
            d.hit.push(a);
            this.HitAlien(a,(6.4*this.Force),0,(-900));
            this.Sparks(a.x,a.y,10,380,Game.Blood);
          }
          for(let $i35=0,$a35=this.bombs;$i35<$a35.length;$i35++){
            let b=$a35[$i35];
            if(((!b.dead&&(Math.abs((b.x-d.x))<60))&&(Math.abs((b.y-d.y))<110))){
              (b.dead=true);
            }
          }
          if(bite){
            (d.bite=0.05);
            for(let $i36=0,$a36=this.rocks;$i36<$a36.length;$i36++){
              let r=$a36[$i36];
              if(((Math.abs((r.x-d.x))<(r.R+40))&&(Math.abs((r.y-d.y))<110))){
                this.HitRock(r,5);
              }
            }
            if(((this.boss&&(Math.abs((d.x-this.bx))<200))&&(Math.abs((d.y-this.by))<90))){
              this.HitBoss(this.BossColumn(Game.Clamp((d.x+this.F((-20),20)),(this.bx-165),(this.bx+165))),(this.by+90),(3*this.Force));
            }
            if(((this.ufo&&(Math.abs((this.ufoX-d.x))<80))&&(Math.abs((122-d.y))<90))){
              this.HitUfo(6);
            }
          }
          break;
        case 7:
          if((d.t>0.3)){
            this.Hunt(d,9,dt);
          }
          this.Fly(d,(430+(120*Math.min(1.5,d.t))),dt);
          if((this.rnd.NextDouble()<(dt*24))){
            this.Sprk(d.x,d.y,this.F((-20),20),this.F(20,80),0.3,3,Game.Honey);
          }
          {
            let h=this.Bump(d,32);
            if((h===1)){
              this.HitAlien(d.target,(1.35*this.Force),(Game.Cos(d.ang)*300),(Game.Sin(d.ang)*300));
            }else{
              if((h===2)){
                this.Area(d.x,d.y,22,(1.35*this.Force),0);
              }
            }
            if((h>0)){
              (d.dead=true);
              this.Blow(d.x,d.y,0.35,Game.Honey);
            }
          }
          break;
      }
    }
  }
  Shards(x,y){
    this.Sparks(x,y,14,420,Game.Rime);
    this.Sparks(x,y,6,260,Game.White);
    this.Flash(x,y,0.8);
    this.Snd(1,0.22,this.F(1.8,2.2),x);
  }
  static Crystal(x,y,ang,len,wide,c,k){
    let dx=Game.Cos(ang),dy=Game.Sin(ang),nx=(-dy),ny=dx,tx=(x+((dx*len)*0.52)),ty=(y+((dy*len)*0.52)),sx=(x+((dx*len)*0.12)),sy=(y+((dy*len)*0.12)),bx=(x-((dx*len)*0.48)),by=(y-((dy*len)*0.48)),ex=(x-((dx*len)*0.14)),ey=(y-((dy*len)*0.14));
    let lx=(sx+(nx*wide)),ly=(sy+(ny*wide)),rx=(sx-(nx*wide)),ry=(sy-(ny*wide));
    let lit=Col.Mix(c,Game.White,0.72).Hot((1.45*k)),mid=c.Hot((1.05*k)),deep=c.Hot((0.34*k)),edge=Col.Mix(c,Game.White,0.6).Hot((1.7*k)).Add();
    (lit.a=(mid.a=(deep.a=k)));
    R.Tri(tx,ty,lit.$k(),lx,ly,mid.$k(),sx,sy,lit.$k());
    R.Tri(tx,ty,lit.$k(),rx,ry,deep.$k(),sx,sy,mid.$k());
    R.Tri(bx,by,deep.$k(),lx,ly,mid.$k(),sx,sy,lit.$k());
    R.Tri(bx,by,deep.$k(),rx,ry,deep.$k(),sx,sy,mid.$k());
    let w=Math.max(1.2,(wide*0.13));
    R.Line$1(tx,ty,lx,ly,w,edge);
    R.Line$1(tx,ty,rx,ry,w,edge);
    R.Line$1(lx,ly,bx,by,(w*0.8),edge.Hot(0.7));
    R.Line$1(rx,ry,bx,by,(w*0.8),edge.Hot(0.7));
    R.Line$1(tx,ty,ex,ey,(w*0.8),edge.Hot(0.8));
    for(let $i37=0,$a37=new Int32Array([(-1),1]);$i37<$a37.length;$i37++){
      let s=$a37[$i37];
      R.Line$1(ex,ey,((x+((dx*len)*0.27))+(((s*nx)*wide)*0.42)),((y+((dy*len)*0.27))+(((s*ny)*wide)*0.42)),(w*0.6),edge.Hot(0.7));
      R.Line$1(bx,by,((x-((dx*len)*0.6))+(((s*nx)*wide)*0.55)),((y-((dy*len)*0.6))+(((s*ny)*wide)*0.55)),w,edge.Hot(0.55));
    }
    R.Poly(sx,sy,(wide*0.3),4,ang,0,Game.White.Hot((1.6*k)));
    R.Glow(sx,sy,(wide*1.5),c.Hot((0.7*k)).Add());
  }
  static Bolt$1(s,t,ship){
    let h=Math.atan2(s.vy,s.vx),a=(h+1.571),dx=Game.Cos(h),dy=Game.Sin(h),k=(s.core?1:0.74);
    let c=Fleet.Bolt[ship],q=Fleet.Trail[ship];
    let f=((((t*30)+s.x))|0);
    {
      switch(ship){
        case 0:
          R.Glow(s.x,s.y,(34*k),q.Hot(0.55).Add());
          R.Pic$1(30,f,(s.x-((dx*26)*k)),(s.y-((dy*26)*k)),(21*k),(44*k),a,q.Hot(2.4).Add());
          R.Pic$1(30,(f+1|0),(s.x-((dx*12)*k)),(s.y-((dy*12)*k)),(13*k),(28*k),a,Game.FireIn.Hot(2.2).Add());
          R.Glow((s.x+(dx*6)),(s.y+(dy*6)),(11*k),Game.White.Hot(1.7).Add());
          break;
        case 1:
          {
            let ox=(s.x+((dx*26)*k)),oy=(s.y+((dy*26)*k));
            R.Pic$1(10,0,s.x,s.y,(20*k),(52*k),a,q.Hot(0.95).Add());
            for(let i=1;(i<=6);i++){
              let j=((i===6)?0:((((Math.imul((i%2),2)-1|0))*((7+(4*Game.Sin((((t*60)+Math.imul(i,2))+s.x))))))*k)),u=(26-Math.imul(i,11)|0),x=((s.x+((dx*u)*k))-(dy*j)),y=((s.y+((dy*u)*k))+(dx*j));
              R.Line$1(ox,oy,x,y,(7*k),c.Hot(1.2).Add());
              R.Line$1(ox,oy,x,y,(2.8*k),Game.White.Hot(2));
              (ox=x);
              (oy=y);
            }
            R.Glow((s.x+((dx*24)*k)),(s.y+((dy*24)*k)),(15*k),Game.White.Hot(1.3).Add());
            break;
          }
        case 2:
          R.Pic$1(10,0,(s.x-((dx*26)*k)),(s.y-((dy*26)*k)),(14*k),(52*k),a,q.Hot(1.2).Add());
          Game.Crystal(s.x,s.y,h,(52*k),(9.5*k),Game.Rime,1);
          break;
        case 3:
          R.Pic$1(10,0,(s.x-((dx*24)*k)),(s.y-((dy*24)*k)),(15*k),(46*k),a,q.Hot(1.6).Add());
          R.Glow(s.x,s.y,(34*k),c.Hot(0.7).Add());
          R.Disc(s.x,s.y,(10.5*k),q.Hot(1.5));
          R.Disc((s.x+(dx*2)),(s.y+(dy*2)),(7*k),c.Hot(1.8));
          R.Disc((s.x+(dx*3)),(s.y+(dy*3)),(3.6*k),Game.White.Hot(2));
          R.Ring(s.x,s.y,(14*k),2,c.Hot(1.2).Add());
          break;
        case 4:
          for(let i=0;(i<3);i++){
            R.Arc((s.x-((dx*((14+Math.imul(i,9)|0)))*k)),(s.y-((dy*((14+Math.imul(i,9)|0)))*k)),(19*k),(((7-(i*1.8)))*k),((h-1.15)+(i*0.14)),(2.3-(i*0.28)),((i===0)?c.Hot(1.8):q.Hot((1.2-(i*0.3))).Add()));
          }
          R.Glow(s.x,s.y,(32*k),q.Hot(0.75).Add());
          R.Arc((s.x-((dx*14)*k)),(s.y-((dy*14)*k)),(18*k),(2.4*k),(h-0.9),1.8,Game.White.Hot(1.9));
          break;
        case 5:
          {
            let b=(1+(0.14*Game.Sin(((t*40)+s.x))));
            R.Glow(s.x,s.y,(32*k),q.Hot(0.7).Add());
            for(let i=1;(i<5);i++){
              R.Disc(((s.x-(((dx*i)*11)*k))-((dy*Game.Sin(((t*24)+i)))*4)),((s.y-(((dy*i)*11)*k))+((dx*Game.Sin(((t*24)+i)))*4)),(((7.5-(i*1.4)))*k),q.Hot((1.3-(i*0.2))).Add());
            }
            R.Disc(s.x,s.y,((10*k)*b),q.Hot(1.1));
            R.Pic$1(12,0,s.x,s.y,((14*k)*b),((14*k)/b),a,c.Hot(1.5));
            R.Disc(((s.x+(dx*3))-(dy*3)),((s.y+(dy*3))+(dx*3)),(3*k),Game.White.Hot(1.8));
            break;
          }
        case 6:
          R.Pic$1(10,0,(s.x-((dx*30)*k)),(s.y-((dy*30)*k)),(11*k),(66*k),a,q.Hot(1.5).Add());
          Game.Crystal(s.x,s.y,h,(70*k),(6.5*k),Game.Blood,1);
          break;
        default:
          R.Pic$1(10,0,(s.x-((dx*20)*k)),(s.y-((dy*20)*k)),(11*k),(40*k),a,q.Hot(1.5).Add());
          R.Glow(s.x,s.y,(28*k),q.Hot(0.6).Add());
          R.Poly(s.x,s.y,(11.5*k),6,a,0,q.Hot(1.3));
          R.Poly(s.x,s.y,(8*k),6,a,0,c.Hot(1.7));
          R.Poly(s.x,s.y,(12.5*k),6,a,2,Game.White.Hot(1.2));
          break;
      }
    }
  }
  DartLights(){
    for(let $i38=0,$a38=this.darts;$i38<$a38.length;$i38++){
      let d=$a38[$i38];
      let c=Fleet.Trail[d.kind];
      if((d.kind===5)){
        for(let i=(-1);(i<=1);i++){
          Voxels.AddLight((d.x+((i*d.r)*0.6)),d.y,230,c.Hot(0.9));
        }
      }else{
        Voxels.AddLight(d.x,d.y,(((d.kind===3)||(d.kind===6))?260:130),c.Hot(0.9));
      }
    }
  }
  DrawDarts(){
    for(let $i39=0,$a39=this.aliens;$i39<$a39.length;$i39++){
      let a=$a39[$i39];
      if((((a.chill>0)&&(a.frost<=0))&&(a.y>(-40)))){
        let k=Math.min(1,a.chill);
        R.Glow(a.x,a.y,(Game.TSize[a.type]*1.15),Game.Rime.Hot((0.3*k)).Add());
      }
      if(((a.burn>0)&&(a.y>(-40)))){
        for(let i=0;(i<3);i++){
          let s=(Game.TSize[a.type]*0.42),b=Math.min(1,(a.burn*2));
          R.Pic$1(30,(((((this.time*26))|0)+Math.imul(i,2)|0)+a.wing|0),(a.x+((((i-1|0))*s)*0.8)),((a.y-(s*1.1))-(((i===1)?8:0))),(s*0.55),(s*1.1),(3.1416+(((i-1|0))*(-0.2))),Game.Flame.Hot((1.3*b)).Add());
        }
      }
    }
    for(let $i40=0,$a40=this.darts;$i40<$a40.length;$i40++){
      let d=$a40[$i40];
      let dx=Game.Cos(d.ang),dy=Game.Sin(d.ang),left=Game.Clamp((((d.life-d.t))*5),0,1),into=Game.Clamp((d.t*7),0,1);
      let f=((((this.time*28))|0)+Math.imul(d.n,3)|0);
      let z=new Col().$c0(0,0,0,0);
      {
        switch(d.kind){
          case 0:
            R.Glow(d.x,d.y,78,Game.Flame.Hot(0.7).Add());
            R.Pic$1(30,f,(d.x-(dx*46)),(d.y-(dy*46)),36,78,(d.ang+1.571),Game.Danger.Hot(2.2).Add());
            R.Pic$1(30,(f+1|0),(d.x-(dx*24)),(d.y-(dy*24)),25,52,(d.ang+1.571),Game.Amber.Hot(2).Add());
            R.Pic$1(28,(8+(f%3)|0),d.x,d.y,26,26,((this.time*6)+d.n),Game.FireIn.Hot(1.7).Add());
            R.Glow(d.x,d.y,18,Game.White.Hot(1.5).Add());
            break;
          case 2:
            if(d.back){
              R.Line$0((d.x-(dx*170)),(d.y-(dy*170)),d.x,d.y,26,z,Game.Rime.Hot(0.75).Add());
              R.Line$0((d.x-(dx*120)),(d.y-(dy*120)),d.x,d.y,7,z,Game.White.Hot(1.2).Add());
            }
            R.Pic$1(10,0,d.x,d.y,44,84,(d.ang+1.571),Fleet.Trail[2].Hot((0.95*into)).Add());
            Game.Crystal(d.x,d.y,d.ang,(104*into),(20*into),Game.Rime,1);
            {
              let g=(0.5+(0.5*Game.Sin(((this.time*16)+(d.n*1.7))))),sx=(d.x+(dx*((46-(60*(((((this.time*1.6)+(d.n*0.17)))%1))))))),sy=(d.y+(dy*((46-(60*(((((this.time*1.6)+(d.n*0.17)))%1)))))));
              R.Pic$1(25,0,sx,sy,(24+(14*g)),(24+(14*g)),0.4,Game.White.Hot((0.9+(0.6*g))).Add());
            }
            break;
          case 3:
            R.Glow(d.x,d.y,120,Game.Amber.Hot(0.65).Add());
            R.Pic$1(30,f,(d.x-(dx*56)),(d.y-(dy*56)),44,84,(d.ang+1.571),Fleet.Trail[3].Hot(2.2).Add());
            R.Disc(d.x,d.y,27,Fleet.Trail[3].Hot(1.3));
            R.Disc(d.x,d.y,21,Game.Gold.Hot(1.6));
            R.Disc((d.x+(dx*4)),(d.y+(dy*4)),12,Game.White.Hot(2));
            for(let i=0;(i<3);i++){
              R.Arc(d.x,d.y,(36+Math.imul(i,2)|0),4,((this.time*9)+(i*2.09)),1.2,Game.Gold.Hot(1.5).Add());
            }
            break;
          case 4:
            R.Glow(d.x,d.y,118,Game.Shade.Hot((0.55*left)).Add());
            R.Glow(d.x,d.y,60,new Col().$c0(0,0,0,0.55));
            for(let j=0;(j<2);j++){
              for(let i=0;(i<4);i++){
                let a=((d.ang+(j*3.1416))-((i*0.22)*((Math.imul(d.n,2)-1|0))));
                R.Arc(d.x,d.y,(52-Math.imul(i,3)|0),(13-(i*2.6)),a,1.5,((i===0)?Col.Mix(Game.Shade,Game.White,0.35).Hot(1.5):Game.Shade.Hot((0.8-(i*0.18))).Add()));
              }
            }
            R.Arc(d.x,d.y,56,3,d.ang,1.5,Game.White.Hot(1.9));
            R.Arc(d.x,d.y,56,3,(d.ang+3.1416),1.5,Game.White.Hot(1.9));
            R.Poly(d.x,d.y,11,4,(this.time*8),0,Game.White.Hot(1.5));
            break;
          case 5:
            for(let e=0;(e<4);e++){
              let v=(((1-(e*0.22)))*into);
              for(let i=0;(i<=24);i++){
                let u=((i/12)-1),x=(d.x+(u*d.r)),y=(((d.y+(((u*u)*d.r)*0.3))+Math.imul(e,19))+(Game.Sin((((u*14)+(this.time*11))+e))*6)),w=((((1-(u*u)))*(((e===0)?20:12)))+1);
                Game.Bend(x,y,(w*0.42),Col.Mix(Game.Acid,Fleet.Trail[5],Math.abs(u)),((e===0)?1:(v*0.7)));
              }
              Game.EndBend();
            }
            R.Glow(d.x,(d.y+20),(d.r*0.9),Fleet.Trail[5].Hot(0.35).Add());
            for(let i=0;(i<9);i++){
              let u=(Game.Sin(((i*2.4)+(this.time*0.8)))*0.9),y=(((d.y+(((u*u)*d.r)*0.3))+20)+(34*(((((this.time*1.3)+(i*0.23)))%1))));
              R.Pic$1(12,0,(d.x+(u*d.r)),y,(9+Math.imul((i%3),4)|0),(9+Math.imul((i%3),4)|0),0,Game.Acid.Hot(1.2));
            }
            break;
          case 6:
            R.Line$0(d.x,(d.y+420),d.x,d.y,60,z,Game.Blood.Hot(0.7).Add());
            R.Line$0(d.x,(d.y+300),d.x,d.y,16,z,Game.White.Hot(1.1).Add());
            R.Pic$1(10,0,d.x,d.y,86,190,0,Game.Blood.Hot(0.8).Add());
            R.Wave(d.x,d.y,90,9);
            Game.Crystal(d.x,d.y,d.ang,250,34,Game.Blood,1);
            for(let i=(-1);(i<=1);(i+=2)){
              Game.Crystal((d.x+Math.imul(i,40)),(d.y+74),d.ang,110,14,Game.Blood,1);
            }
            break;
          case 7:
            {
              let b=Game.Sin(((this.time*70)+d.n));
              R.Glow(d.x,d.y,40,Game.Honey.Hot(0.7).Add());
              R.Line$0((d.x-(dx*44)),(d.y-(dy*44)),d.x,d.y,8,z,Game.Honey.Hot(1.3).Add());
              for(let $i41=0,$a41=new Int32Array([(-1),1]);$i41<$a41.length;$i41++){
                let s=$a41[$i41];
                R.Tri((d.x+(dx*4)),(d.y+(dy*4)),Game.White.Hot(0.8).A(0.6),((d.x-(dx*9))-((dy*s)*((17+(3*b))))),((d.y-(dy*9))+((dx*s)*((17+(3*b))))),Game.Honey.A(0.45),(d.x-(dx*9)),(d.y-(dy*9)),Game.Honey.A(0.6));
              }
              R.Poly(d.x,d.y,10,6,d.ang,0,Game.Honey.Hot(1.4));
              R.Poly(d.x,d.y,11,6,d.ang,2,Game.White.Hot(1.2));
              R.Tri((d.x+(dx*19)),(d.y+(dy*19)),Game.White.Hot(1.7),((d.x+(dx*7))-(dy*5)),((d.y+(dy*7))+(dx*5)),Game.Honey,((d.x+(dx*7))+(dy*5)),((d.y+(dy*7))-(dx*5)),Game.Honey);
              break;
            }
        }
      }
    }
  }
  PowerHud(){
    let v=Game.Clamp((1-(this.powerT/Fleet.Wait[this.ship])),0,1);
    let c=Fleet.Trail[this.ship];
    R.Rect(714,94,164,6,Col.Hex(1712684));
    R.Rect(714,94,(164*v),6,c.Hot(((v>=1)?1.2:0.85)));
    R.Text(Fleet.Ability[this.ship],878,104,15,Fleet.Bolt[this.ship],1);
  }
  static Hue(h){
    (h*=6.2832);
    return new Col().$c0((0.55+(0.45*Game.Cos(h))),(0.55+(0.45*Game.Cos((h-2.09)))),(0.55+(0.45*Game.Cos((h+2.09)))),1);
  }
  Onscreen(a){
    return ((((!a.dead&&(a.y>0))&&(a.y<1140))&&(a.x>0))&&(a.x<900));
  }
  AnyAlien(){
    for(let i=0;((i<12)&&(this.aliens.length>0));i++){
      let a=this.aliens[this.rnd.Next(this.aliens.length)];
      if(this.Onscreen(a)){
        return a;
      }
    }
    return null;
  }
  Nip(a,dmg){
    if(a.dead){
      return;
    }
    (a.hp-=((dmg*this.pow)*(((a.type===0)?this.Big:1))));
    (a.flash=Math.max(a.flash,0.35));
    if((a.hp<=0)){
      this.KillAlien(a,0,0);
    }
  }
  Area(x,y,r,dmg,push){
    for(let i=0;(i<this.aliens.length);i++){
      let a=this.aliens[i];
      if((!a.dead&&(Game.Len((a.x-x),(a.y-y))<(r+18)))){
        this.HitAlien(a,dmg,(((a.x-x))*push),(((a.y-y))*push));
      }
    }
    for(let $i42=0,$a42=this.rocks;$i42<$a42.length;$i42++){
      let k=$a42[$i42];
      if((Game.Len((k.x-x),(k.y-y))<(r+k.R))){
        this.HitRock(k,dmg);
      }
    }
    if((this.ufo&&(Game.Len((this.ufoX-x),(122-y))<(r+40)))){
      this.HitUfo(dmg);
    }
    if(((this.boss&&(Math.abs((x-this.bx))<(r+180)))&&(Math.abs((y-this.by))<(r+80)))){
      this.HitBoss(this.BossColumn(Game.Clamp(x,(this.bx-165),(this.bx+165))),(this.by+90),dmg);
    }
  }
  static SegDist(x,y,x1,y1,x2,y2){
    let dx=(x2-x1),dy=(y2-y1),u=Game.Clamp(((((((x-x1))*dx)+(((y-y1))*dy)))/((((dx*dx)+(dy*dy))+0.01))),0,1);
    return Game.Len(((x1+(dx*u))-x),((y1+(dy*u))-y));
  }
  AimX(q){
    return (((q.target!==null)&&!q.target.dead)?q.target.x:(this.boss?(this.bx+q.ox):(q.x+q.vx)));
  }
  AimY(q){
    return (((q.target!==null)&&!q.target.dead)?q.target.y:(this.boss?(this.by+q.oy):(q.y+q.vy)));
  }
  Add(kind,x,y,life){
    let q=Object.assign(new Toy(),{kind:kind,x:x,y:y,life:life,ox:this.F((-130),130),oy:this.F((-20),50)});
    this.toys.push(q);
    return q;
  }
  Launch$0(k){
    let l=this.lv[k];
    let any=(((this.AnyAlien()!==null)||this.boss)||this.ufo);
    if(!any){
      return;
    }
    if((((k===14)&&!this.boss)&&(this.Nearest(this.px,this.py,(360+Math.imul(90,l)|0),((q)=>{
      return !q.dead;
    }))===null))){
      return;
    }
    (this.cool[k]=(Game.CoolBase[(k-14|0)]-(Game.CoolCut[(k-14|0)]*l)));
    if((k>=26)){
      this.HybridLaunch(k,l);
      return;
    }
    {
      switch(k){
        case 14:
          this.Add(k,this.px,this.py,0.75);
          this.Snd(17,0.4,0.45,this.px);
          this.Shake(0.25);
          break;
        case 15:
          for(let i=0;(i<(3+Math.imul(2,l)|0));i++){
            let m=this.Add(k,0,0,4);
            (m.t=((-0.05)-(i*0.17)));
            (m.r=this.F(0.75,1.25));
          }
          this.Snd(4,0.3,0.45,this.px);
          break;
        case 16:
          {
            let q=this.Add(k,this.px,(this.py-60),(3.6+(0.5*l)));
            (q.ang=((-1.571)+this.F((-0.5),0.5)));
            (q.path=new Float32Array(48));
            this.Snd(17,0.25,1.6,this.px);
            break;
          }
        case 17:
          this.Add(k,this.px,(this.py-50),2);
          this.Snd(15,0.25,0.7,this.px);
          break;
        case 18:
          {
            let i=(this.droneTurn++%this.DroneCount);
            (this.cool[k]/=(this.DroneCount*0.5));
            let a=this.Nearest(this.droneX[i],this.droneY[i],1000,((q)=>{
              return (q.y<(this.droneY[i]-60));
            }));
            let tx=((a!==null)?a.x:(this.boss?this.bx:this.droneX[i])),ty=((a!==null)?a.y:(this.boss?this.by:0)),an=Math.atan2((ty-this.droneY[i]),(tx-this.droneX[i]));
            this.shots.push(Object.assign(new Shot(),{x:this.droneX[i],y:(this.droneY[i]-22),vx:(Game.Cos(an)*950),vy:(Game.Sin(an)*950)}));
            this.Snd(0,0.06,1.7,this.droneX[i]);
            break;
          }
        case 19:
          {
            let a=this.AnyAlien();
            let q=this.Add(k,this.px,(this.py-50),9);
            (q.vx=((a!==null)?a.x:(this.boss?(this.bx+this.F((-120),120)):this.px)));
            (q.vy=((a!==null)?a.y:(this.boss?(this.by+40):300)));
            (q.n=this.rnd.Next(1000));
            (q.col=Game.Hue(this.F(0,1)));
            this.Snd(4,0.2,1.8,this.px);
            break;
          }
        case 20:
          this.Add(k,this.px,(this.py-90),(3.2+(0.3*l)));
          this.Snd(16,0.25,0.5,this.px);
          break;
        case 21:
          {
            let q=this.Add(k,this.px,(this.py-60),(3.4+(0.3*l)));
            let a=this.AnyAlien();
            (q.vx=Game.Clamp(((a!==null)?a.x:(this.boss?this.bx:this.px)),170,730));
            (q.vy=Game.Clamp(((a!==null)?a.y:this.by),190,520));
            (q.n=(3+l|0));
            this.Snd(17,0.3,0.8,this.px);
            break;
          }
        case 22:
          for(let i=0;(i<(((l>=3)?2:1)));i++){
            let q=this.Add(k,this.px,300,1.35);
            for(let $i43=0,$a43=this.aliens;$i43<$a43.length;$i43++){
              let a=$a43[$i43];
              if(((this.Onscreen(a)&&(((q.target===null)||(a.hp>q.target.hp))))&&!this.toys.some(((o)=>{
                return (((o!==q)&&(o.kind===22))&&(o.target===a));
              })))){
                (q.target=a);
              }
            }
            if(((q.target===null)&&!this.boss)){
              (q.dead=true);
            }
            (q.x=this.AimX(q));
            (q.y=this.AimY(q));
          }
          this.Snd(10,0.16,2.2,this.px);
          break;
        case 23:
          {
            let got=[];
            for(let i=0;(i<(1+l|0));i++){
              let a=this.Nearest(this.px,this.py,600,((q)=>{
                return !got.includes(q);
              }));
              if(((a===null)&&!(((this.boss&&(i===0))&&(Game.Len((this.bx-this.px),(this.by-this.py))<640))))){
                break;
              }
              let t=this.Add(k,this.px,this.py,0.6);
              (t.target=a);
              (t.n=i);
              if((a!==null)){
                got.push(a);
              }
            }
            if(((got.length===0)&&!this.boss)){
              (this.cool[k]=0.3);
            }else{
              this.Snd(4,0.2,0.5,this.px);
            }
            break;
          }
        case 25:
          {
            let c=(2+Math.imul(2,l)|0);
            for(let i=0;(i<c);i++){
              let q=this.Add(k,this.px,this.py,3);
              (q.n=i);
              (q.stage=(-c));
              (q.ang=(-1.571));
            }
            this.Snd(5,0.22,1.9,this.px);
            break;
          }
      }
    }
  }
  Exotics(dt,shoot){
    for(let k=14;(k<36);k++){
      (this.cool[k]-=(dt*this.rate));
      if((((shoot&&(((this.lv[k]>0)||(((k===18)&&(this.DroneCount>0))))))&&(k!==24))&&(this.cool[k]<=0))){
        this.Launch$0(k);
      }
    }
    for(let i=0;(i<5);i++){
      let s=(Math.imul((i%2),2)-1|0),gx=(this.px+(s*((92+Math.imul((i/2|0),46)|0)))),gy=(((this.py+26)+Math.imul((i/2|0),44))+(Game.Sin(((this.time*3)+Math.imul(i,2)))*7)),q=Math.min(1,(dt*((8-i|0))));
      if((Game.Len((gx-this.droneX[i]),(gy-this.droneY[i]))>500)){
        (this.droneX[i]=gx);
        (this.droneY[i]=gy);
      }
      (this.droneX[i]+=(((gx-this.droneX[i]))*q));
      (this.droneY[i]+=(((gy-this.droneY[i]))*q));
    }
    this.FlyStep(dt);
    for(let i=0;(i<this.toys.length);i++){
      let q=this.toys[i];
      (q.t+=dt);
      (q.bite-=dt);
      if((q.t>q.life)){
        (q.dead=true);
      }
      if(!q.dead){
        this.ToyStep(q,dt,this.lv[q.kind]);
      }
    }
    $removeAll(this.toys,((q)=>{
      return q.dead;
    }));
  }
  ToyStep(q,dt,l){
    let bite=(q.bite<=0);
    if((q.kind>=26)){
      this.HybridStep(q,dt,l,bite);
      return;
    }
    {
      let land,at;
      switch(q.kind){
        case 14:
          (q.r=(((420+Math.imul(90,l)|0))*((1-(((1-(q.t/q.life)))*((1-(q.t/q.life))))))));
          for(let i=0;(i<this.aliens.length);i++){
            let a=this.aliens[i];
            if(((a.dead||q.hit.includes(a))||(Game.Len((a.x-q.x),(a.y-q.y))>(q.r+20)))){
              continue;
            }
            q.hit.push(a);
            (a.frost=(1.3+(0.5*l)));
            this.Sparks(a.x,a.y,6,200,Game.DropCol[14]);
            this.HitAlien(a,(1.5+(1.5*l)),0,0);
          }
          for(let $i44=0,$a44=this.bombs;$i44<$a44.length;$i44++){
            let b=$a44[$i44];
            if(((!b.dead&&(q.r<170))&&(Game.Len((b.x-q.x),(b.y-q.y))<q.r))){
              (b.dead=true);
              this.Sparks(b.x,b.y,4,120,Game.DropCol[14]);
            }
          }
          if(((this.boss&&(q.stage===0))&&(Game.Len((this.bx-q.x),(this.by-q.y))<(q.r+90)))){
            (q.stage=1);
            this.HitBoss(this.BossColumn(Game.Clamp(q.x,(this.bx-160),(this.bx+160))),(this.by+90),(5+Math.imul(5,l)|0));
          }
          break;
        case 15:
          if((q.t<0)){
            return;
          }
          if((q.stage===0)){
            (q.stage=1);
            (q.target=this.AnyAlien());
            let gx=((q.target!==null)?q.target.x:(this.boss?(this.bx+q.ox):this.F(100,800))),gy=((q.target!==null)?q.target.y:(this.boss?(this.by+q.oy):420)),side=(this.F(120,420)*((Math.imul(this.rnd.Next(2),2)-1|0)));
            (q.x=(gx+side));
            (q.y=(-90));
            let d=Game.Len(side,(gy+90));
            (q.vx=(((-side)/d)*1000));
            (q.vy=((((gy+90))/d)*1000));
            (q.r=Math.max(0.7,q.r));
            (q.oy=gy);
          }
          (q.x+=(q.vx*dt));
          (q.y+=(q.vy*dt));
          if((this.rnd.NextDouble()<(dt*60))){
            this.Sprk((q.x+this.F((-14),14)),(q.y+this.F((-14),14)),(((-q.vx)*0.2)+this.F((-60),60)),(((-q.vy)*0.2)+this.F((-60),60)),this.F(0.3,0.6),this.F(3,6),Game.Flame);
          }
          land=(q.y>=q.oy);
          if(!land){
            for(let $i45=0,$a45=this.aliens;$i45<$a45.length;$i45++){
              let a=$a45[$i45];
              if((!a.dead&&(Game.Len((a.x-q.x),(a.y-q.y))<38))){
                (land=true);
              }
            }
          }
          if(land){
            (q.dead=true);
            this.Blow(q.x,q.y,(1*q.r),Game.Flame);
            this.Shake(0.22);
            this.Snd(2,0.3,0.45,q.x);
            this.Area(q.x,q.y,(74*q.r),(2.5+Math.imul(2,l)),3);
          }
          break;
        case 16:
          (q.x+=((Game.Cos(q.ang)*800)*dt));
          (q.y+=((Game.Sin(q.ang)*800)*dt));
          $copy(q.path,0,q.path,2,46);
          (q.path[0]=q.x);
          (q.path[1]=q.y);
          (q.n=Math.min(24,(q.n+1|0)));
          if(((((q.x<30)&&(Game.Cos(q.ang)<0)))||(((q.x>870)&&(Game.Cos(q.ang)>0))))){
            (q.ang=(3.1416-q.ang));
            this.Sparks(q.x,q.y,6,240,Game.DropCol[16]);
            (q.target=null);
          }
          if(((((q.y<70)&&(Game.Sin(q.ang)<0)))||(((q.y>1080)&&(Game.Sin(q.ang)>0))))){
            (q.ang=(-q.ang));
            this.Sparks(q.x,q.y,6,240,Game.DropCol[16]);
            (q.target=null);
          }
          if(!bite){
            break;
          }
          at=this.Nearest(q.x,q.y,58,((a)=>{
            return (a!==q.target);
          }));
          if((at!==null)){
            (q.bite=0.04);
            (q.target=at);
            this.HitAlien(at,(1.8+(1.4*l)),0,0);
            this.Sparks(q.x,q.y,7,320,Game.DropCol[16]);
            let next=this.Nearest(q.x,q.y,420,((a)=>{
              return ((a!==at)&&(Game.Len((a.x-q.x),(a.y-q.y))>70));
            }));
            (q.ang=((next!==null)?Math.atan2((next.y-q.y),(next.x-q.x)):((q.ang+3.1416)+this.F((-0.9),0.9))));
          }else{
            let c;
            if(this.OnBoss(q.x,q.y,{get v(){return c;},set v($v){c=$v;}})){
              (q.bite=0.12);
              this.HitBoss(c,q.y,(3+Math.imul(2,l)|0));
              (q.ang=(Math.atan2((q.y-this.by),(q.x-this.bx))+this.F((-0.5),0.5)));
            }
            for(let $i46=0,$a46=this.rocks;$i46<$a46.length;$i46++){
              let k=$a46[$i46];
              if((Game.Len((k.x-q.x),(k.y-q.y))<(k.R+24))){
                (q.bite=0.1);
                this.HitRock(k,4);
              }
            }
            if((this.ufo&&(Game.Len((this.ufoX-q.x),(122-q.y))<60))){
              (q.bite=0.1);
              this.HitUfo(3);
            }
          }
          break;
        case 17:
          (q.y-=(((380+(320*q.t)))*dt));
          (q.r=(54+(((150+Math.imul(40,l)|0))*Math.min(1.3,q.t))));
          if((q.y<(-120))){
            (q.dead=true);
            break;
          }
          for(let i=0;(i<this.aliens.length);i++){
            let a=this.aliens[i];
            let dx=(((a.x-q.x))/q.r);
            if((((a.dead||(Math.abs(dx)>1.05))||(Math.abs(((a.y-q.y)-(((dx*dx)*q.r)*0.55)))>40))||q.hit.includes(a))){
              continue;
            }
            q.hit.push(a);
            this.HitAlien(a,(2+(1.7*l)),0,(-500));
          }
          for(let $i47=0,$a47=this.rocks;$i47<$a47.length;$i47++){
            let k=$a47[$i47];
            if(((bite&&(Math.abs((k.x-q.x))<q.r))&&(Math.abs((k.y-q.y))<50))){
              this.HitRock(k,1.5);
            }
          }
          if((((bite&&this.boss)&&(Math.abs((q.x-this.bx))<(180+q.r)))&&(Math.abs((q.y-this.by))<80))){
            this.HitBoss(this.BossColumn(Game.Clamp((q.x+this.F((-q.r),q.r)),(this.bx-165),(this.bx+165))),(this.by+90),(1.2+l));
          }
          if((((bite&&this.ufo)&&(Math.abs((this.ufoX-q.x))<q.r))&&(Math.abs((122-q.y))<40))){
            this.HitUfo(2);
          }
          if(bite){
            (q.bite=0.08);
          }
          break;
        case 19:
          if((q.stage===0)){
            let d=(Game.Len((q.vx-q.x),(q.vy-q.y))+0.1),s=(860*dt);
            (q.ang=Math.atan2((q.vy-q.y),(q.vx-q.x)));
            this.Sprk(q.x,q.y,this.F((-50),50),this.F(40,160),this.F(0.3,0.6),4,q.col);
            if((d>(s+4))){
              (q.x+=((((q.vx-q.x))/d)*s));
              (q.y+=((((q.vy-q.y))/d)*s));
              break;
            }
            (q.stage=1);
            (q.t=0);
            (q.life=1.25);
            this.Snd(3,0.35,1.5,q.x);
            this.Shake(0.25);
            this.Area(q.x,q.y,(120+Math.imul(18,l)|0),(3+(2.6*l)),2.5);
          }
          break;
        case 20:
          {
            let a=this.Nearest(q.x,q.y,700,((z)=>{
              return true;
            }));
            let gx=((a!==null)?a.x:(this.boss?this.bx:q.x));
            (q.vx+=(((Game.Clamp((((gx-q.x))*2),(-260),260)-q.vx))*Math.min(1,(dt*3))));
            (q.x+=(q.vx*dt));
            if((q.y>330)){
              (q.y-=(340*dt));
            }else{
              (q.y+=((Game.Sin((q.t*3))*50)*dt));
            }
            for(let i=0;(i<this.aliens.length);i++){
              let z=this.aliens[i];
              let dx=(q.x-z.x),dy=(q.y-z.y),d=(Game.Len(dx,dy)+0.1);
              if(((z.dead||!z.ready)||(d>250))){
                continue;
              }
              let k=(((380*((1-(d/250))))*dt)*(((z.type===0)?0.5:1)));
              (z.pullX+=((((dx/d)*k)*0.7)-(((dy/d)*k)*1.3)));
              (z.pullY+=((((dy/d)*k)*0.7)+(((dx/d)*k)*1.3)));
              (z.rot+=(dt*5));
              if(((bite&&(Math.abs(dx)<100))&&(Math.abs(dy)<130))){
                this.Nip(z,(0.7+(0.5*l)));
              }
            }
            for(let $i48=0,$a48=this.rocks;$i48<$a48.length;$i48++){
              let k=$a48[$i48];
              if((bite&&(Game.Len((k.x-q.x),(k.y-q.y))<120))){
                this.HitRock(k,2);
              }
            }
            if((((bite&&this.boss)&&(Math.abs((q.x-this.bx))<250))&&(Math.abs((q.y-this.by))<190))){
              this.HitBoss(this.BossColumn(Game.Clamp((q.x+this.F((-70),70)),(this.bx-165),(this.bx+165))),(this.by+90),(1.3+l));
            }
            if(bite){
              (q.bite=0.12);
            }
            break;
          }
        case 21:
          {
            let go=Math.min(1,(dt*4.5));
            (q.x+=(((q.vx-q.x))*go));
            (q.y+=(((q.vy-q.y))*go));
            (q.r=((((128+Math.imul(16,l)|0))*Game.Clamp((q.t*2),0,1))*Game.Clamp((((q.life-q.t))*5),0,1)));
            (q.ang+=(dt*1.5));
            if((!bite||(q.t<0.3))){
              break;
            }
            (q.bite=0.14);
            for(let i=0;(i<this.aliens.length);i++){
              let a=this.aliens[i];
              if((a.dead||(Game.Len((a.x-q.x),(a.y-q.y))>(q.r+40)))){
                continue;
              }
              for(let j=0;(j<q.n);j++){
                if(Game.OnThread(q,j,a.x,a.y,28)){
                  this.Nip(a,(0.9+(0.7*l)));
                  this.Sparks(a.x,a.y,3,240,Game.DropCol[21]);
                  break;
                }
              }
            }
            for(let $i49=0,$a49=this.rocks;$i49<$a49.length;$i49++){
              let k=$a49[$i49];
              if((Game.Len((k.x-q.x),(k.y-q.y))<(q.r+k.R))){
                this.HitRock(k,1.5);
              }
            }
            if(((this.boss&&(Math.abs((q.x-this.bx))<250))&&(Math.abs((q.y-this.by))<180))){
              this.HitBoss(this.BossColumn(Game.Clamp((q.x+this.F((-100),100)),(this.bx-165),(this.bx+165))),(this.by+90),(1.4+(0.9*l)));
            }
            break;
          }
        case 22:
          if((q.stage===0)){
            let go=Math.min(1,(dt*14));
            if((((q.target!==null)&&!q.target.dead)||this.boss)){
              (q.x+=(((this.AimX(q)-q.x))*go));
              (q.y+=(((this.AimY(q)-q.y))*go));
            }
            if((q.t<0.75)){
              break;
            }
            (q.stage=1);
            this.Blow(q.x,q.y,2,Game.DropCol[22]);
            this.Shake(0.5);
            (this.aberr=Math.max(this.aberr,0.35));
            this.Snd(16,0.4,1.7,q.x);
            this.Area(q.x,q.y,84,(8+Math.imul(6,l)|0),2);
          }else{
            if(bite){
              (q.bite=0.1);
              this.Area(q.x,q.y,60,(1+l|0),0);
            }
          }
          break;
        case 23:
          {
            if(!this.Alive){
              (q.dead=true);
              break;
            }
            let gx=this.AimX(q),gy=this.AimY(q);
            if((((q.target!==null)&&!q.target.dead)||(this.boss&&(q.stage===0)))){
              (q.x=gx);
              (q.y=gy);
            }
            if(((q.stage!==0)||(q.t<0.17))){
              break;
            }
            (q.stage=1);
            this.Sparks(q.x,q.y,10,300,Col.Hex(13212324));
            if((q.target!==null)){
              if(!q.target.dead){
                (q.target.pullX+=(((this.px-q.x))*0.16));
                (q.target.pullY+=Math.min(60,(((this.py-q.y))*0.16)));
                this.HitAlien(q.target,(3+(2.4*l)),(((this.px-q.x))*2),(((this.py-q.y))*2));
              }
            }else{
              if(this.boss){
                this.HitBoss(this.BossColumn(Game.Clamp(q.x,(this.bx-165),(this.bx+165))),(this.by+90),(4+Math.imul(3,l)|0));
              }
            }
            break;
          }
        case 25:
          {
            let c=(-q.stage);
            if((c>0)){
              let u=((c>1)?((q.n/((c-1)))-0.5):0),a=((-1.571)+(u*2.3)),go=Math.min(1,(dt*12)),rr=118;
              if(!this.Alive){
                (q.dead=true);
                break;
              }
              (q.x+=((((this.px+(Game.Cos(a)*rr))-q.x))*go));
              (q.y+=((((this.py+(Game.Sin(a)*rr))-q.y))*go));
              (q.ang+=(((a-q.ang))*go));
              if((q.t<(0.55+(q.n*0.07)))){
                break;
              }
              (q.target=null);
              let bd=1E+09;
              for(let $i50=0,$a50=this.aliens;$i50<$a50.length;$i50++){
                let z=$a50[$i50];
                if(!this.Onscreen(z)){
                  continue;
                }
                let d=Game.Len((z.x-q.x),(z.y-q.y));
                for(let $i51=0,$a51=this.toys;$i51<$a51.length;$i51++){
                  let o=$a51[$i51];
                  if(((((o!==q)&&(o.kind===25))&&(o.stage===1))&&(o.target===z))){
                    (d+=600);
                  }
                }
                if((d<bd)){
                  (bd=d);
                  (q.target=z);
                }
              }
              (q.stage=1);
              (q.vx=0);
              (q.vy=(-600));
              this.Snd(17,0.12,this.F(1.8,2.1),q.x);
            }
            if((((q.target!==null)&&!q.target.dead)||this.boss)){
              (q.ang=Math.atan2((this.AimY(q)-q.y),(this.AimX(q)-q.x)));
            }
            (q.x+=((Game.Cos(q.ang)*1350)*dt));
            (q.y+=((Game.Sin(q.ang)*1350)*dt));
            if(((((q.x<(-80))||(q.x>980))||(q.y<(-80)))||(q.y>1280))){
              (q.dead=true);
              break;
            }
            for(let i=0;(i<this.aliens.length);i++){
              let z=this.aliens[i];
              if(((z.dead||(Game.Len((z.x-q.x),(z.y-q.y))>42))||q.hit.includes(z))){
                continue;
              }
              q.hit.push(z);
              this.HitAlien(z,(3.5+(2.2*l)),(Game.Cos(q.ang)*600),(Game.Sin(q.ang)*600));
              this.Sparks(q.x,q.y,9,360,Game.DropCol[25]);
              if((z===q.target)){
                (q.dead=true);
                break;
              }
            }
            let bc;
            if((!q.dead&&this.OnBoss(q.x,q.y,{get v(){return bc;},set v($v){bc=$v;}}))){
              (q.dead=true);
              this.HitBoss(bc,q.y,(3.5+(2.2*l)));
              this.Sparks(q.x,q.y,9,360,Game.DropCol[25]);
            }
            break;
          }
      }
    }
  }
  static Thread(q,j,x1,y1,x2,y2){
    let s=(6.2832/q.n);
    let k=(j+(((q.n>=5)?2:1))|0);
    (x1.v=(q.x+(Game.Cos((q.ang+(j*s)))*q.r)));
    (y1.v=(q.y+(Game.Sin((q.ang+(j*s)))*q.r)));
    (x2.v=(q.x+(Game.Cos((q.ang+(k*s)))*q.r)));
    (y2.v=(q.y+(Game.Sin((q.ang+(k*s)))*q.r)));
  }
  static OnThread(q,j,x,y,r){
    let a,b,c,d;
    Game.Thread(q,j,{get v(){return a;},set v($v){a=$v;}},{get v(){return b;},set v($v){b=$v;}},{get v(){return c;},set v($v){c=$v;}},{get v(){return d;},set v($v){d=$v;}});
    return (Game.SegDist(x,y,a,b,c,d)<r);
  }
  FlyStep(dt){
    let l=this.lv[24],want=(((l>0)&&this.Alive)?(8+Math.imul(8,l)|0):0);
    while((this.flies.length<want)){
      this.flies.push(Object.assign(new Fly(),{x:(this.px+this.F((-40),40)),y:(this.py+this.F((-40),40)),vx:this.F((-300),300),vy:this.F((-300),300),cd:this.F(0,0.5)}));
    }
    if((this.flies.length>want)){
      this.flies.splice(want,(this.flies.length-want|0));
    }
    for(let i=0;(i<this.flies.length);i++){
      let f=this.flies[i];
      (f.cd-=dt);
      if(((f.target!==null)&&f.target.dead)){
        (f.target=null);
      }
      if((((f.target===null)&&(f.cd<=0))&&this.fire)){
        (f.target=this.AnyAlien());
      }
      let gx,gy;
      if(((f.target!==null)&&this.fire)){
        (gx=f.target.x);
        (gy=f.target.y);
      }else{
        if(((this.boss&&this.fire)&&(this.by>0))){
          (gx=(this.bx+(Game.Sin(Math.imul(i,7))*150)));
          (gy=(this.by+40));
        }else{
          (gx=(this.px+(Game.Cos(((this.time*2.4)+(i*1.7)))*96)));
          (gy=(this.py+(Game.Sin(((this.time*3.1)+(i*1.7)))*72)));
        }
      }
      let dx=(gx-f.x),dy=(gy-f.y),d=(Game.Len(dx,dy)+0.1),k=Math.exp(((-3.2)*dt));
      (f.vx=(((f.vx+(((((dx/d)*2300)+this.F((-1500),1500)))*dt)))*k));
      (f.vy=(((f.vy+(((((dy/d)*2300)+this.F((-1500),1500)))*dt)))*k));
      (f.x+=(f.vx*dt));
      (f.y+=(f.vy*dt));
      if(((f.cd>0)||(d>34))){
        continue;
      }
      if((f.target!==null)){
        this.Nip(f.target,(0.16+(0.12*l)));
        (f.cd=0.4);
        (f.vx+=this.F((-500),500));
        (f.vy+=this.F((-500),500));
        if((this.rnd.Next(4)===0)){
          (f.target=null);
        }
      }else{
        if((this.boss&&this.fire)){
          (f.cd=0.5);
          this.HitBoss(this.BossColumn(Game.Clamp(f.x,(this.bx-165),(this.bx+165))),(this.by+90),(0.3+(0.15*l)));
        }
      }
    }
  }
  ExoticLights(){
    for(let $i52=0,$a52=this.toys;$i52<$a52.length;$i52++){
      let q=$a52[$i52];
      let c=Game.DropCol[q.kind];
      if((q.t<0)){
        continue;
      }
      let left=(q.life-q.t);
      if((q.kind>=26)){
        this.HybridLight(q);
        continue;
      }
      if((q.kind===19)){
        Voxels.AddLight(q.x,q.y,((q.stage===0)?120:330),q.col.Hot(((q.stage===0)?0.8:(1.8*Game.Clamp(left,0,1)))));
      }else{
        if((q.kind===22)){
          if((q.stage===1)){
            for(let y=0;(y<q.y);(y+=120)){
              Voxels.AddLight(q.x,y,260,c.Hot(1.4));
            }
          }
        }else{
          if((q.kind!==23)){
            Voxels.AddLight(q.x,q.y,(((q.kind===20)||(q.kind===21))?260:150),c.Hot(0.9));
          }
        }
      }
    }
  }
  DrawExotics(){
    if(((this.lv[23]>0)&&this.Alive)){
      for(let i=0;(i<4);i++){
        let s=(Math.imul((i%2),2)-1|0);
        Game.Tentacle((this.px+(s*14)),(this.py+20),((this.px+(s*((54+Math.imul((i/2|0),34)|0))))+(Game.Sin(((this.time*2)+i))*14)),(((this.py+118)-Math.imul((i/2|0),46))+(Game.Sin(((this.time*2.7)+Math.imul(i,2)))*12)),9,(i*1.9),0.5);
      }
    }
    for(let $i53=0,$a53=this.toys;$i53<$a53.length;$i53++){
      let q=$a53[$i53];
      if((q.t>=0)){
        this.DrawToy(q);
      }
    }
    if(this.Alive){
      for(let i=0;(i<this.DroneCount);i++){
        let x=this.droneX[i],y=this.droneY[i];
        let c=Game.DropCol[18];
        R.Glow(x,y,44,c.Hot(0.3).Add());
        R.Pic$1(10,0,x,(y+27),7,(19+(3*Game.Sin(((this.time*60)+i)))),0,Game.Jet.Hot(2).Add());
        Game.Spr(Fleet.Pic(this.ship),(3+($round((Game.Clamp((this.lean/0.26),(-1),1)*3))|0)|0),x,y,29,29,(this.lean*0.5),0,1.15);
      }
    }
    let fc=Game.DropCol[24];
    for(let $i54=0,$a54=this.flies;$i54<$a54.length;$i54++){
      let f=$a54[$i54];
      R.Line$0((f.x-(f.vx*0.05)),(f.y-(f.vy*0.05)),f.x,f.y,3.2,new Col().$c0(0,0,0,0),fc.Hot(1.4).Add());
      R.Glow(f.x,f.y,15,fc.Hot(0.9).Add());
      R.Disc(f.x,f.y,2.2,Game.White.Hot(1.6));
    }
  }
  DrawToy(q){
    if((q.kind>=26)){
      this.DrawHybrid(q);
      return;
    }
    let c=Game.DropCol[q.kind],z=new Col().$c0(0,0,0,0);
    let left=(q.life-q.t),sin=Game.Clamp((q.t*6),0,1),sout=Game.Clamp((left*5),0,1);
    {
      switch(q.kind){
        case 14:
          {
            let k=(1-(q.t/q.life));
            R.Wave(q.x,q.y,q.r,(14*k));
            R.Glow(q.x,q.y,(q.r*1.1),c.Hot((0.28*k)).Add());
            R.Ring(q.x,q.y,q.r,(5+(9*k)),c.Hot((1.5*k)).Add());
            R.Ring(q.x,q.y,(q.r*0.93),2.5,Game.White.Hot((1.3*k)).Add());
            for(let i=0;(i<44);i++){
              let a=((i*0.1428)+(Game.Sin((i*12.9))*0.05)),l=(26+(34*Math.abs(Game.Sin((i*7.7))))),w=((0.5/Math.max(60,q.r))*18),ca=Game.Cos(a),sa=Game.Sin(a);
              R.Tri((q.x+(Game.Cos((a-w))*q.r)),(q.y+(Game.Sin((a-w))*q.r)),c.Hot((0.7*k)).Add(),(q.x+(Game.Cos((a+w))*q.r)),(q.y+(Game.Sin((a+w))*q.r)),c.Hot((0.7*k)).Add(),(q.x+(ca*((q.r+l)))),(q.y+(sa*((q.r+l)))),Game.White.Hot((1.4*k)).Add());
            }
            break;
          }
        case 15:
          {
            let sp=(Game.Len(q.vx,q.vy)+0.1),dx=(q.vx/sp),dy=(q.vy/sp),s=(34*q.r);
            for(let i=8;(i>=1);i--){
              let u=(i/9),w=(s*((1.5-(u*0.9))));
              R.Pic$1(14,(i+q.n|0),((q.x-((dx*i)*22))+((Game.Sin(((this.time*14)+i))*7)*u)),(q.y-((dy*i)*22)),w,w,((i*1.7)+(this.time*5)),Col.Mix(Game.FireIn,Game.Danger,u).Hot((0.85*((1-u)))).Add());
            }
            R.Glow(q.x,q.y,(s*2.3),Game.Flame.Hot(0.7).Add());
            R.Pic$1(8,(((q.r*100))|0),q.x,q.y,s,s,(((this.time*7)*q.ox)*0.02),new Col().$c0(1.7,0.95,0.6,1));
            R.Glow((q.x+((dx*s)*0.4)),(q.y+((dy*s)*0.4)),(s*0.9),Game.FireIn.Hot(0.8).Add());
            break;
          }
        case 16:
          {
            let s=(34*Math.min(sin,sout));
            for(let i=1;(i<q.n);i++){
              let k=(1-(i/24));
              R.Line$1(q.path[(Math.imul(i,2)-2|0)],q.path[(Math.imul(i,2)-1|0)],q.path[Math.imul(i,2)],q.path[(Math.imul(i,2)+1|0)],(34*k),c.Hot((0.55*k)).Add());
              R.Line$1(q.path[(Math.imul(i,2)-2|0)],q.path[(Math.imul(i,2)-1|0)],q.path[Math.imul(i,2)],q.path[(Math.imul(i,2)+1|0)],(9*k),Game.White.Hot((0.9*k)).Add());
            }
            R.Glow(q.x,q.y,68,c.Hot(0.6).Add());
            R.Pic$1(19,0,q.x,q.y,(s*1.25),(s*1.25),(this.time*26),new Col().$c0(3,0.68,0.22,1));
            R.Ring(q.x,q.y,s,3,c.Hot(1.5));
            break;
          }
        case 17:
          for(let e=0;(e<4);e++){
            let k=(((1-(e*0.24)))*sin),oy=Math.imul(e,20);
            for(let i=0;(i<=22);i++){
              let u=((i/11)-1),x=(q.x+(u*q.r)),y=((q.y+(((u*u)*q.r)*0.55))+oy),w=((((1-(u*u)))*(((e===0)?20:12)))+1);
              let h=Col.Mix(c,Col.Hex(7246808),Math.abs(u));
              Game.Bend(x,y,(w*0.4),h,((e===0)?1:(k*0.75)));
            }
            Game.EndBend();
          }
          R.Glow(q.x,(q.y+14),(q.r*0.9),c.Hot(0.35).Add());
          break;
        case 19:
          if((q.stage===0)){
            R.Pic$1(10,0,(q.x-(Game.Cos(q.ang)*24)),(q.y-(Game.Sin(q.ang)*24)),9,34,(q.ang+1.571),q.col.Hot(1.8).Add());
            R.Glow(q.x,q.y,34,q.col.Hot(1).Add());
            R.Disc(q.x,q.y,5,Game.White.Hot(1.8));
            break;
          }
          if((q.t<0.1)){
            R.Glow(q.x,q.y,170,Game.White.Hot((1.3*((1-(q.t*10))))).Add());
          }
          for(let ring=0;(ring<3);ring++){
            let h=Game.Hue(((q.n*0.137)+(ring*0.31)));
            let n=(30-Math.imul(ring,7)|0);
            let R0=(((190-Math.imul(ring,54)|0))*((0.8+(0.1*this.lv[19])))),d1=(R0*((1-Math.exp(((-4.2)*q.t))))),d0=(R0*((1-Math.exp(((-4.2)*Math.max(0,(q.t-0.13))))))),fall=((70*q.t)*q.t),k=Game.Clamp((left*1.5),0,1);
            for(let i=0;(i<n);i++){
              let a=((((i*6.2832)/n)+(ring*0.2))+q.n),m=(0.86+(0.14*Game.Sin(((i*5.1)+q.n)))),tw=(k*(((q.t>0.5)?(0.45+(0.55*Math.abs(Game.Sin(((this.time*24)+(i*2.3)))))):1))),x=(q.x+((Game.Cos(a)*d1)*m)),y=((q.y+((Game.Sin(a)*d1)*m))+fall);
              R.Line$0((q.x+((Game.Cos(a)*d0)*m)),((q.y+((Game.Sin(a)*d0)*m))+(fall*0.8)),x,y,4.2,h.A(0),h.Hot((1.5*tw)).Add());
              R.Glow(x,y,13,h.Hot((1.3*tw)).Add());
              R.Disc(x,y,2,Game.White.Hot((1.5*tw)).Add());
            }
          }
          break;
        case 20:
          {
            let k=Math.min(sin,sout);
            R.Glow(q.x,q.y,190,c.Hot((0.22*k)).Add());
            R.Wave(q.x,q.y,70,(9*k));
            for(let j=0;(j<17);j++){
              let u=(j/16),cy=((q.y+112)-(236*u)),rad=(((12+((96*u)*((0.6+(0.4*u))))))*k),cx=(q.x+((Game.Sin(((q.t*5)-(u*4)))*20)*u)),a0=(((-q.t)*((19-(8*u))))+(j*1.1)),ox=0,oy=0;
              for(let i=0;(i<=13);i++){
                let a=(a0+(i*0.4)),x=(cx+(Game.Cos(a)*rad)),y=(cy+((Game.Sin(a)*rad)*0.27)),f=(i/13);
                if((i>0)){
                  let h=Col.Mix(c,Col.Hex(8364232),u).Hot((((((Game.Sin(a)>0)?1.15:0.45))*f)*k)).Add();
                  R.Line$1(ox,oy,x,y,(4+(7*u)),h);
                  if((Game.Sin(a)>0.2)){
                    R.Line$1(ox,oy,x,y,1.8,Game.White.Hot((f*k)).Add());
                  }
                }
                (ox=x);
                (oy=y);
              }
            }
            for(let i=0;(i<12);i++){
              let u=((((i/12)+(q.t*0.9)))%1),a=((q.t*11)+(i*2.4)),rad=(20+(110*u));
              R.Glow((q.x+(Game.Cos(a)*rad)),(((q.y+112)-(236*u))+((Game.Sin(a)*rad)*0.27)),9,Game.White.Hot(k).Add());
            }
            break;
          }
        case 21:
          if((q.r<4)){
            break;
          }
          R.Glow(q.x,q.y,(q.r*1.5),c.Hot(0.2).Add());
          R.Ring(q.x,q.y,q.r,2,c.Hot(0.7).Add());
          for(let j=0;(j<q.n);j++){
            let a,b,d,e;
            Game.Thread(q,j,{get v(){return a;},set v($v){a=$v;}},{get v(){return b;},set v($v){b=$v;}},{get v(){return d;},set v($v){d=$v;}},{get v(){return e;},set v($v){e=$v;}});
            Game.Streak(a,b,d,e,(3.2+(Game.Sin(((this.time*50)+j))*0.6)),c);
          }
          for(let j=0;(j<q.n);j++){
            let a=(q.ang+((j*6.2832)/q.n)),x=(q.x+(Game.Cos(a)*q.r)),y=(q.y+(Game.Sin(a)*q.r));
            R.Glow(x,y,38,c.Hot(0.9).Add());
            R.Poly(x,y,13,4,(this.time*6),0,Game.White.Hot(1.4));
            R.Poly(x,y,19,4,((-this.time)*4),3,c.Hot(1.5));
          }
          break;
        case 22:
          if((q.stage===0)){
            let k=Game.Clamp((q.t/0.75),0,1),r=(130-(80*k));
            R.Ring(q.x,q.y,r,3,c.Hot(1.3));
            for(let i=0;(i<4);i++){
              let a=((i*1.571)+(q.t*5));
              R.Arc(q.x,q.y,(r+12),5,a,0.7,c.Hot(1.5));
              R.Line$1((q.x+(Game.Cos(a)*r)),(q.y+(Game.Sin(a)*r)),(q.x+(Game.Cos(a)*((r-22)))),(q.y+(Game.Sin(a)*((r-22)))),3,Game.White.Hot(1.3));
            }
            R.Line$1(q.x,(-80),q.x,q.y,(1.5+(2.5*k)),c.Hot((0.9*k)).Add());
            break;
          }
          {
            let k=(Game.Clamp((((q.t-0.75))*12),0,1)*Game.Clamp((left*5),0,1)),w=Math.max(1,((34*k)+((Game.Sin((this.time*70))*2.5)*k)));
            Game.Ray(q.x,(-90),q.y,w,c);
            R.Glow(q.x,q.y,(170*k),c.Hot(0.9).Add());
            R.Glow(q.x,q.y,(74*k),Game.White.Hot(1.4).Add());
            for(let i=0;(i<3);i++){
              R.Ring(q.x,q.y,(40+((((((q.t*2.4)+(i/3)))%1))*150)),(4*k),c.Hot((0.9*k)).Add());
            }
            break;
          }
        case 23:
          {
            let k=((q.t<0.17)?(q.t/0.17):Game.Clamp((left/0.43),0,1));
            (k=(1-(((1-k))*((1-k)))));
            let s=(Math.imul((q.n%2),2)-1|0);
            Game.Tentacle((this.px+(s*10)),(this.py+6),(this.px+(((q.x-this.px))*k)),(this.py+(((q.y-this.py))*k)),15,((q.n*2.1)+s),1);
            if(((q.t>0.12)&&(q.t<0.3))){
              R.Glow(q.x,q.y,60,Col.Hex(13212324).Hot(0.9).Add());
            }
            break;
          }
        case 25:
          {
            let ca=Game.Cos(q.ang),sa=Game.Sin(q.ang),g=Game.Clamp((q.t*5),0,1);
            if((q.stage===1)){
              R.Line$0((q.x-(ca*190)),(q.y-(sa*190)),q.x,q.y,15,z,Col.Hex(16756768).Hot(1.1).Add());
              R.Line$0((q.x-(ca*120)),(q.y-(sa*120)),q.x,q.y,5,z,Game.White.Hot(1.4).Add());
            }
            R.Pic$1(10,0,q.x,q.y,24,64,(q.ang+1.571),Col.Hex(16756768).Hot((0.9*g)).Add());
            let tx=(q.x+((ca*46)*g)),ty=(q.y+((sa*46)*g)),hx=(q.x-(ca*22)),hy=(q.y-(sa*22));
            let lit=Game.White.Hot((1.6*g)),mid=c.Hot((1.05*g));
            R.Tri(tx,ty,lit,(hx-(sa*7)),(hy+(ca*7)),mid,hx,hy,lit);
            R.Tri(tx,ty,lit,(hx+(sa*7)),(hy-(ca*7)),mid.Hot(0.6),hx,hy,mid);
            R.Line$1((hx-(sa*15)),(hy+(ca*15)),(hx+(sa*15)),(hy-(ca*15)),5,Game.Amber.Hot((1.2*g)));
            R.Line$1(hx,hy,(hx-(ca*17)),(hy-(sa*17)),4.5,Col.Hex(6050918).Hot((1.2*g)));
            R.Disc((hx-(ca*19)),(hy-(sa*19)),4.5,Game.Amber.Hot((1.4*g)));
            break;
          }
      }
    }
  }
  static Tentacle(x0,y0,x1,y1,w,phase,glow){
    let dx=(x1-x0),dy=(y1-y0),l=(Game.Len(dx,dy)+0.1),nx=((-dy)/l),ny=(dx/l),ox=x0,oy=y0,amp=Math.min(44,(l*0.16));
    let n=26;
    let body=Col.Hex(3814736),edge=Game.DropCol[23],cup=Col.Hex(13212324);
    for(let pass=0;(pass<2);pass++){
      for(let i=0;(i<=n);i++){
        let u=(i/n),s=((Game.Sin((((u*8)-(R.Time*11))+phase))*amp)*Game.Sin((u*2.6))),x=((x0+(dx*u))+(nx*s)),y=((y0+(dy*u))+(ny*s)),t=(w*((1-(u*0.82))));
        if((i>0)){
          if((pass===0)){
            R.Glow(x,y,(t*3.6),edge.Hot((0.17*glow)).Add());
          }else{
            R.Line$1(ox,oy,x,y,(t*2),body.Hot((0.75+(0.5*u))));
            R.Disc(x,y,t,body.Hot((0.75+(0.5*u))));
            R.Disc((x-((nx*t)*0.35)),(y-((ny*t)*0.35)),(t*0.45),edge.Hot(1.15));
            if(((i%2)===0)){
              R.Disc((x+((nx*t)*0.6)),(y+((ny*t)*0.6)),(t*0.36),cup.Hot(1.15));
            }
          }
        }
        (ox=x);
        (oy=y);
      }
    }
  }
  DrawFrozen(a){
    let c=Game.DropCol[14];
    let k=Game.Clamp((a.frost*3),0,1),s=(Game.TSize[a.type]*0.78);
    R.Glow(a.x,a.y,(s*1.5),c.Hot((0.35*k)).Add());
    R.Poly(a.x,a.y,s,6,a.wing,0,c.Hot((0.3*k)).Add());
    R.Poly(a.x,a.y,s,6,a.wing,2.5,Game.White.Hot((0.9*k)).Add());
    for(let i=0;(i<6);i++){
      let q=(a.wing+(i*1.0472));
      R.Line$1(a.x,a.y,(a.x+(Game.Cos(q)*s)),(a.y+(Game.Sin(q)*s)),1.6,c.Hot((0.6*k)).Add());
      R.Tri((a.x+((Game.Cos((q-0.16))*s)*0.9)),(a.y+((Game.Sin((q-0.16))*s)*0.9)),c.Hot((0.8*k)).Add(),(a.x+((Game.Cos((q+0.16))*s)*0.9)),(a.y+((Game.Sin((q+0.16))*s)*0.9)),c.Hot((0.8*k)).Add(),(a.x+((Game.Cos(q)*s)*1.35)),(a.y+((Game.Sin(q)*s)*1.35)),Game.White.Hot(k).Add());
    }
  }
  ExoticShowing(k){
    if((k===18)){
      return ((this.shots.length>6)&&(this.intro>3));
    }
    if((k===24)){
      return ((this.flies.length>0)&&(this.intro>4));
    }
    for(let $i55=0,$a55=this.toys;$i55<$a55.length;$i55++){
      let q=$a55[$i55];
      if((q.kind===k)){
        if((k>=26)){
          if(this.HybridShowing(q)){
            return true;
          }
          continue;
        }
        {
          switch(k){
            case 14:
              if(((q.t>0.42)&&(q.hit.length>1))){
                return true;
              }
              break;
            case 15:
              if(((this.toys.filter(((o)=>{
                return ((o.kind===15)&&(o.stage===1));
              })).length>2)&&(q.y>150))){
                return true;
              }
              break;
            case 19:
              if(((q.stage===1)&&(q.t>0.22))){
                return true;
              }
              break;
            case 22:
              if(((q.stage===1)&&(q.t>0.9))){
                return true;
              }
              break;
            case 23:
              if((q.t>0.16)){
                return true;
              }
              break;
            case 25:
              if((q.t>0.62)){
                return true;
              }
              break;
            case 17:
              if((q.t>0.6)){
                return true;
              }
              break;
            default:
              if((q.t>1.3)){
                return true;
              }
              break;
          }
        }
      }
    }
    return false;
  }
  static ExoticIcon(k,x,y,c){
    if((k>=26)){
      Game.HybridIcon(k,x,y,c);
      return;
    }
    {
      switch(k){
        case 14:
          for(let i=0;(i<3);i++){
            let a=((i*1.0472)+0.5236);
            R.Line$1((x-(Game.Cos(a)*15)),(y-(Game.Sin(a)*15)),(x+(Game.Cos(a)*15)),(y+(Game.Sin(a)*15)),3,c);
            for(let $i56=0,$a56=new Int32Array([(-1),1]);$i56<$a56.length;$i56++){
              let s=$a56[$i56];
              let ex=(x+((s*Game.Cos(a))*9)),ey=(y+((s*Game.Sin(a))*9));
              R.Line$1(ex,ey,(ex+((s*Game.Cos((a+0.9)))*6)),(ey+((s*Game.Sin((a+0.9)))*6)),2.2,c);
              R.Line$1(ex,ey,(ex+((s*Game.Cos((a-0.9)))*6)),(ey+((s*Game.Sin((a-0.9)))*6)),2.2,c);
            }
          }
          break;
        case 15:
          R.Disc((x+5),(y+6),8,c);
          for(let i=(-1);(i<=1);i++){
            R.Line$1(((x-13)+Math.imul(i,5)),((y-13)-Math.imul(i,5)),((x+1)+Math.imul(i,4)),((y+1)-Math.imul(i,4)),3,c);
          }
          break;
        case 16:
          R.Ring(x,y,9,3.5,c);
          for(let i=0;(i<8);i++){
            let a=((i*0.7854)+(R.Time*3));
            R.Tri((x+(Game.Cos(a)*9)),(y+(Game.Sin(a)*9)),c,(x+(Game.Cos((a+0.5))*9)),(y+(Game.Sin((a+0.5))*9)),c,(x+(Game.Cos((a+0.6))*16)),(y+(Game.Sin((a+0.6))*16)),c);
          }
          break;
        case 17:
          for(let e=0;(e<3);e++){
            for(let i=0;(i<6);i++){
              let u=((i/3)-1),v=((((i+1|0))/3)-1),r=(15-Math.imul(e,3)|0);
              R.Line$1((x+(u*r)),(((y-9)+Math.imul(e,8))+((u*u)*7)),(x+(v*r)),(((y-9)+Math.imul(e,8))+((v*v)*7)),(3.2-(e*0.6)),c);
            }
          }
          break;
        case 18:
          for(let $i57=0,$a57=new Int32Array([(-1),1]);$i57<$a57.length;$i57++){
            let s=$a57[$i57];
            R.Tri((x+Math.imul(s,8)),(y-11),c,((x+Math.imul(s,8))-6),(y+7),c,((x+Math.imul(s,8))+6),(y+7),c);
            R.Rect(((x+Math.imul(s,8))-2),(y+9),4,4,c);
          }
          break;
        case 19:
          for(let i=0;(i<10);i++){
            let a=(i*0.6283);
            R.Line$1((x+(Game.Cos(a)*5)),(y+(Game.Sin(a)*5)),(x+(Game.Cos(a)*((((i%2)===0)?16:11)))),(y+(Game.Sin(a)*((((i%2)===0)?16:11)))),2.6,c);
          }
          break;
        case 20:
          for(let i=0;(i<5);i++){
            R.Line$1((((x-14)+(i*2.6))+(Game.Sin(((R.Time*5)+i))*2)),((y-12)+Math.imul(i,6)),(((x+14)-(i*2.6))+(Game.Sin(((R.Time*5)+i))*2)),((y-12)+Math.imul(i,6)),3.4,c);
          }
          break;
        case 21:
          for(let i=0;(i<5);i++){
            let a=((i*1.2566)-1.571),b=(a+2.5133);
            R.Line$1((x+(Game.Cos(a)*15)),(y+(Game.Sin(a)*15)),(x+(Game.Cos(b)*15)),(y+(Game.Sin(b)*15)),2.4,c);
          }
          break;
        case 22:
          R.Ring(x,y,11,2.6,c);
          for(let i=0;(i<4);i++){
            let a=(i*1.571);
            R.Line$1((x+(Game.Cos(a)*6)),(y+(Game.Sin(a)*6)),(x+(Game.Cos(a)*17)),(y+(Game.Sin(a)*17)),2.8,c);
          }
          R.Disc(x,y,3,c);
          break;
        case 23:
          R.Disc(x,(y-7),8,c);
          for(let i=(-2);(i<=2);i++){
            let ox=(x+Math.imul(i,3)),oy=(y-3);
            for(let j=1;(j<=5);j++){
              let nx=((x+(i*((3+(j*0.9)))))+(Game.Sin(((j*1.6)+i))*2)),ny=((y-3)+(j*3.4));
              R.Line$1(ox,oy,nx,ny,(3.4-(j*0.4)),c);
              (ox=nx);
              (oy=ny);
            }
          }
          break;
        case 24:
          for(let i=0;(i<7);i++){
            let a=((i*0.9)+(R.Time*((1+((i%3)*0.4))))),r=(5+(i*1.6));
            R.Disc((x+(Game.Cos(a)*r)),(y+(Game.Sin(a)*r)),2.6,c);
          }
          break;
        default:
          for(let $i58=0,$a58=new Int32Array([(-1),1]);$i58<$a58.length;$i58++){
            let s=$a58[$i58];
            R.Line$1((x-Math.imul(s,10)),(y+11),(x+Math.imul(s,10)),(y-13),3.4,c);
            R.Line$1((x-Math.imul(s,11)),(y+4),(x-Math.imul(s,3)),(y+10),3,c);
          }
          break;
      }
    }
  }
  static BayX(i){
    return (450+(((i-3.5))*106));
  }
  static BayAt(x,y){
    for(let i=0;(i<8);i++){
      if(((Math.abs((x-Game.BayX(i)))<52)&&(Math.abs((y-502))<66))){
        return i;
      }
    }
    return (-1);
  }
  static HangarBackdrop(t){
    Game.Sky(((t*60)+900),1);
  }
  static Hangar(sel,t,since,cleared){
    Voxels.Lights.length=0;
    Game.Stars(t,(t*60),0.9);
    let x=450,y=(286+(Game.Sin((t*2.2))*7)),k=(1.25+(0.35*Game.Clamp((since*6),0,1)));
    let c=Fleet.Paint[sel];
    R.Glow(x,y,300,Col.Hex(8162464).Hot(0.13).Add());
    Game.ShipAt(sel,x,y,(Game.Sin((t*1.3))*0.24),t,1.05,k);
    if(!Fleet.Flies(sel,cleared)){
      R.Glow(x,y,210,new Col().$c0(0,0,0,0.86));
      R.Glow(x,y,130,new Col().$c0(0,0,0,0.55));
      Game.Padlock(x,y,2.6,Game.Amber);
    }
    for(let i=0;(i<8);i++){
      let bx=Game.BayX(i);
      let q=Fleet.Paint[i];
      if((i===sel)){
        R.Glow(bx,502,78,q.Hot(0.26).Add());
        R.Rect((bx-30),558,60,3,Game.Amber);
      }
      Game.ShipAt(i,bx,502,0,t,0.45,((i===sel)?0.6:0.5));
      if(!Fleet.Flies(i,cleared)){
        R.Glow(bx,502,64,new Col().$c0(0,0,0,0.85));
        Game.Padlock(bx,502,1,Game.Cream);
      }
    }
    Game.Band(600,930,0.5);
  }
  static Padlock(x,y,s,c){
    R.Rect((x-(11*s)),(y-(3*s)),(22*s),(17*s),c);
    R.Arc(x,(y-(3*s)),(8*s),(3.4*s),3.1416,3.1416,c);
    R.Rect((x-(1.5*s)),(y+(2*s)),(3*s),(7*s),Game.Ink);
  }
  static HangarText(sel,hot,cleared){
    R.Text("CHOOSE YOUR SHIP",450,62,66,Game.Cream,0);
    let fly=Fleet.Flies(sel,cleared);
    R.Text(Fleet.Name[sel],450,574,58,Fleet.Bolt[sel],0);
    R.Text(($s(($s(Fleet.Element[sel])+":  "))+$s(Fleet.About[sel])),450,640,23,Game.Cream,0);
    R.Text(($s(($s(Fleet.Ability[sel])+":  "))+$s(Fleet.Deed[sel])),450,672,23,Game.Cream,0);
    let label=["Armour","Speed","Damage","Fire rate","Mega charge"];
    let low=new Float32Array([40,350,0.7,0.6,0.4]),high=new Float32Array([170,740,1.2,1.3,2]);
    let all=[Fleet.Hp,Fleet.Speed,Fleet.Power,Fleet.Rate,Fleet.Mega];
    for(let i=0;(i<5);i++){
      let y=(724+Math.imul(i,45)|0),v=Game.Clamp((((all[i][sel]-low[i]))/((high[i]-low[i]))),0.05,1);
      let on=Math.max(1,($round((v*12))|0));
      R.Text(label[i],372,y,25,Game.Cream,1);
      for(let j=0;(j<12);j++){
        R.Rect((396+Math.imul(j,25)|0),(y+5),21,20,((j<on)?Fleet.Bolt[sel]:Col.Hex(2304820)));
      }
      R.Text(((i===0)?($fs(Fleet.Hp[sel])+" HP"):($ds($round(((all[i][sel]/all[i][0])*100)))+"%")),712,y,25,Col.Hex(11121340),(-1));
    }
    R.Rect(300,968,300,62,(!fly?Col.Hex(2765372):(hot?Game.Amber.Hot(1.1):Game.Amber)));
    R.Text((fly?"LAUNCH":"LOCKED"),450,981,33,(fly?Game.Ink:Col.Hex(11121340)),0);
    if(!fly){
      R.Text(($s(("Clear "+(Fleet.Need[sel])))+" campaign missions to win this ship"),450,1042,21,Game.Amber,0);
    }
    R.Text("Left and right or 1 to 8 to choose, then Enter. You can also click.",450,1080,21,Col.Hex(11121340),0);
  }
  static StoryLength(page){
    let n=0;
    for(let $i59=0,$a59=Game.Story[page];$i59<$a59.length;$i59++){
      let s=$a59[$i59];
      (n+=s.length);
    }
    return n;
  }
  static StoryBackdrop(t){
    Game.Sky(((t*14)+300),2);
  }
  static Rand(i){
    let v=(Math.sin(((i*91.17)+4.3))*43758.5453);
    return ((v-Math.floor(v)));
  }
  static StoryScene(page,t,since){
    Voxels.Lights.length=0;
    Game.Stars(t,(t*14),0.9);
    let gy=985;
    for(let i=0;(i<6);i++){
      let k=(0.5+(0.5*Game.Sin(((t*((3+i|0)))+i))));
      R.Glow((80+Math.imul(i,150)|0),(gy-20),210,Game.Fire.Hot((0.2+(0.12*k))).Add());
    }
    for(let i=0;(i<9);i++){
      let k=(((i%4)===0)?0:(((i%2)===0)?1:2));
      let x=((450+Math.imul(((i-4|0)),104)|0)+(Game.Sin(((t*0.5)+i))*26)),y=(((175+Math.imul(Math.abs((i-4|0)),28)|0)+(Game.Sin(((t*1.3)+Math.imul(i,2)))*12))+Math.imul(((i%2)),70));
      Game.Alienship(k,x,y,(Game.Sin(((t*0.5)+i))*0.08),0,0);
      let shot=((((t*0.55)+(i*0.37)))%1);
      if((((k===0)&&(shot<0.35))&&(page<2))){
        R.Line$1(x,(y+50),(x+Math.imul(20,((i-4|0)))),(gy-60),(9*((1-(shot/0.35)))),Game.Danger.Hot(1.6).Add());
        R.Line$1(x,(y+50),(x+Math.imul(20,((i-4|0)))),(gy-60),3,Game.White.Hot((1.5*((1-(shot/0.35))))).Add());
      }else{
        if((k!==0)){
          let by=((y+40)+(shot*(((gy-y)-90))));
          R.Glow(x,by,26,Game.Danger.Hot(0.8).Add());
          R.Disc(x,by,5,Game.White.Hot(1.4));
        }
      }
    }
    for(let i=(-1);(i<=1);i++){
      R.Pic$1(31,0,(450+Math.imul(i,1566)),864,((i===0)?785:(-785)),345,0,Game.White);
    }
    for(let i=0;(i<6);i++){
      R.Glow((60+Math.imul(i,160)|0),(gy-30),170,Game.Fire.Hot((0.05+(0.07*Math.abs(Game.Sin(((t*((2.3+(i*0.7))))+Math.imul(i,2))))))).Add());
    }
    for(let i=0;(i<2);i++){
      let r=(150-Math.imul(i,34)|0),x=(250+Math.imul(i,430)|0),f=((Game.Rand(((((t*9))|0)+Math.imul(i,5)|0))>0.35)?1:0.35);
      R.Arc(x,gy,r,2.2,(3.35+(i*0.1)),0.9,Col.Hex(9422056).Hot((0.35*f)).Add());
      R.Arc(x,gy,r,2.2,4.75,(0.7+(i*0.3)),Col.Hex(9422056).Hot((0.22*f)).Add());
    }
    for(let i=0;(i<7);i++){
      let x=((60+Math.imul(i,132)|0)+(40*Game.Rand(i))),b=((gy-14)-(62*Game.Rand((i+3|0)))),big=((0.3+((0.75*Game.Rand((Math.imul(i,5)+2|0)))*Game.Rand((i+31|0))))+(((i===2)?0.35:0)));
      for(let j=0;(j<7);j++){
        let u=(((((t*0.32)+(j/7))+(Game.Rand(i)*0.7)))%1),s=(20+(74*u)),lit=Math.max(0,(1-(u*2.2)));
        R.Pic$1(14,(j+i|0),((x+(Game.Sin(((u*4)+i))*12))+((46*u)*u)),(b-(u*260)),s,(s*1.15),(j+(t*0.25)),new Col().$c0((0.03+(0.11*lit)),(0.026+(0.038*lit)),(0.028+(0.012*lit)),((1.25*((1-u)))*Game.Clamp((u*9),0,1))));
      }
      for(let j=0;(j<3);j++){
        let u=(((((t*0.75)+(j/3))+Game.Rand((i+11|0))))%1),s=(((34+(24*u)))*big);
        let q=Math.min(6,(((u*7))|0));
        let a=(Game.Rand(((Math.imul(i,3)+j|0)+(((((t*0.75)+(j/3))+Game.Rand((i+11|0))))|0)|0))*6);
        let body=Game.Fire.Hot((1.1*Math.min(1,(u*5))));
        (body.a=(0.35*((1-u))));
        R.Pic$1(28,q,(x+((18*big)*Game.Sin(((j*2.1)+i)))),((b+4)-((u*74)*big)),s,(s*1.3),a,body.$k());
        R.Pic$1(28,(8+q|0),(x+((18*big)*Game.Sin(((j*2.1)+i)))),((b+4)-((u*74)*big)),s,(s*1.3),a,Game.Amber.Hot((0.9*Math.min(1,(u*5)))).Add());
      }
      R.Glow(x,b,(90+(110*big)),Game.Fire.Hot((0.24+(0.1*Game.Sin(((t*9)+Math.imul(i,2)))))).Add());
    }
    for(let i=0;(i<3);i++){
      let u=((((t*0.6)+(i*0.41)))%1.6);
      if((u>0.4)){
        continue;
      }
      let q=((((t*0.6)+(i*0.41)))|0);
      let x=(90+(720*Game.Rand((Math.imul(q,3)+i|0)))),y=((gy-30)-(110*Game.Rand((q+Math.imul(i,7)|0)))),k=(1-(u/0.4));
      let fr=Math.min(7,((((u/0.4)*8))|0));
      let fs=(62+(110*u));
      let fb=Game.Fire.Hot(1.25);
      (fb.a=0.5);
      R.Pic$1(28,fr,x,y,fs,fs,q,fb.$k());
      R.Pic$1(28,(8+fr|0),x,y,fs,fs,q,Game.FireIn.Hot(1.1).Add());
      R.Glow(x,y,210,Game.Fire.Hot(((0.8*k)*k)).Add());
    }
    for(let i=0;(i<16);i++){
      let far=Game.Rand((i+20|0)),dir=(((i%5)===0)?(-1):1),y=((gy+30)+(120*far)),s=(0.55+(0.75*far)),sp=((((46+(34*Game.Rand(i))))*s)*1.3),x=((((((Game.Rand((i+70|0))*1100)+(t*sp)))%1100))-100);
      if((dir<0)){
        (x=(900-x));
      }
      let wave=((page>=1)&&((i%4)===0));
      if(wave){
        (x=(120+Math.imul(i,52)|0));
      }
      let hh=(34*s);
      R.Glow(x,y,(17*s),new Col().$c0(0,0,0,0.5));
      R.Pic$1(32,(wave?(8+(((((t*5)+i))|0)%2)|0):(((((t*((11+(4*Game.Rand(i)))))+Math.imul(i,3)))|0)%8)),x,(y-(hh*0.6)),(dir*hh),hh,0,Game.White);
    }
    if((page===2)){
      let u=(1-Math.pow((1-Game.Clamp((since/1.8),0,1)),3)),y=(1330-(480*u));
      R.Glow(450,y,250,Game.Jet.Hot(0.35).Add());
      Game.ShipAt(0,450,(y+(Game.Sin((t*2))*6)),(Game.Sin((t*1.1))*0.12),t,(1.8-(u*0.6)),1.45);
    }
  }
  static StoryText(page,shown,t,level,quiet){
    let cut=(((page===2)&&(shown>=Game.StoryLength(page)))&&quiet);
    Game.Panel("DISTRESS CALL","New Haven Colony",Col.Hex(10273998),Game.Story[page],29,shown,t,level,cut);
    for(let i=0;(i<Game.Story.length);i++){
      R.Disc((450+Math.imul(((i-1|0)),24)),746,5,((i===page)?Game.Amber:Col.Hex(5595501)));
    }
    R.Text("Space to jump ahead     Esc to skip the intro",876,1166,18,Col.Hex(11121340),1);
  }
  static Panel(head,who,c,lines,size,shown,t,level,lost){
    R.Rect(60,462,780,262,Game.Ink.A(0.86));
    R.Rect(60,462,780,40,c.Hot(0.3).A(0.9));
    R.Rect(60,462,5,262,c);
    if((((((t*2))|0)%2)===0)){
      R.Disc(88,482,7,Game.Danger);
    }
    R.Text(head,106,470,22,Game.Cream,(-1));
    R.Text((lost?"SIGNAL LOST":who),822,471,20,(lost?Game.Danger:c),1);
    let loud=Math.max(0,level),px0=82,py0=520,mid=(py0+88);
    R.Rect(px0,py0,140,184,Col.Hex(329739).A(0.92));
    R.Frame(px0,py0,140,184,1,c.Hot(0.35));
    for(let i=1;(i<4);i++){
      R.Rect(px0,(py0+Math.imul(i,44)),140,1,c.Hot(0.1));
      R.Rect((px0+Math.imul(i,35)),py0,1,176,c.Hot(0.1));
    }
    let ox=(px0+4),oy=mid;
    for(let i=1;(i<=66);i++){
      let n=(Game.Rand((Math.imul((((t*30))|0),71)+i|0))-0.5),e=Math.max(0,(1-(Math.abs((i-33|0))/36))),a=(((((lost?1.2:(3+Math.min(150,(loud*520)))))*n)*e)+((lost?0:(((Game.Sin(((i*0.9)-(t*30)))*loud)*90)*e)))),nx=((px0+4)+Math.imul(i,2)),ny=Game.Clamp((mid+a),(py0+8),(py0+164));
      R.Line$1(ox,oy,nx,ny,1.6,((lost?Game.Danger:c)).Hot(0.95));
      (ox=nx);
      (oy=ny);
    }
    R.Text((lost?"NO SIGNAL":"AUDIO ONLY"),(px0+70),(py0+160),15,(lost?Game.Danger:c),0);
    let left=shown;
    for(let i=0;((i<lines.length)&&(left>0));i++){
      let s=lines[i];
      let n=Math.min(left,s.length);
      (left-=s.length);
      let part=s.substr(0,n);
      R.Text(part,248,(528+Math.imul(i,44)),size,((i===0)?Game.Amber:Game.Cream),(-1));
      if((n<s.length)){
        R.Rect((251+R.Width(part,size)),(532+Math.imul(i,44)),12,25,c);
      }
    }
  }
  static Natural(c){
    for(let i=0;(i<c.length);i++){
      let l=(((0.3*c[i].r)+(0.59*c[i].g))+(0.11*c[i].b));
      (c[i]=Col.Mix(new Col().$c0((l*0.95),(l*0.95),(l*0.95),1),c[i],0.62));
    }
    return c;
  }
  F(a,b){
    return (a+(this.rnd.NextDouble()*((b-a))));
  }
  static Sin(a){
    return Math.sin(a);
  }
  static Cos(a){
    return Math.cos(a);
  }
  static Len(x,y){
    return Math.sqrt(((x*x)+(y*y)));
  }
  static Clamp(v,a,b){
    return ((v<a)?a:((v>b)?b:v));
  }
  Snd(s,v,p,x){
    if(!this.silent){
      Audio.Play(s,v,p,(((x-450))/620));
    }
  }
  Shake(a){
    (this.shake=Math.min(1.3,Math.max(this.shake,a)));
  }
  get LaserOn(){
    return (this.bLaser>0);
  }
  get Alive(){
    return ((this.deadT<=0)&&!this.over);
  }
  get Mult(){
    return Math.min(8,(1+(this.combo/6|0)|0));
  }
  Banner(a,b,t){
    (this.bannerText=a);
    (this.bannerSub=b);
    (this.banner=t);
  }
  Launch$1(){
    (this.hp=this.MaxHp);
    (this.py=1330);
    (this.pvx=(this.pvy=0));
    (this.enterT=1.3);
    (this.inv=2.9);
  }
  get Firepower(){
    let f=(((1.504/((0.16-(0.02*this.lv[0]))))+Math.imul(3,this.gun))+(((this.lv[2]>0)?(3+(3.5*this.lv[2])):0)));
    for(let $i60=0,$a60=Game.Upgrades;$i60<$a60.length;$i60++){
      let k=$a60[$i60];
      if(((Game.TakesSlot(k)&&(k!==2))&&(this.lv[k]>0))){
        (f+=(2.5+Math.imul(2,this.lv[k])));
      }
    }
    return ((f*Fleet.Power[this.ship])*Fleet.Rate[this.ship]);
  }
  get Gap(){
    return Math.max(2.5,(4.3-(this.wave*0.13)));
  }
  get Fall(){
    return Math.min(310,(178+Math.imul(this.wave,8)|0));
  }
  Put(type,x,y,at,path){
    let hp=(((((type===0)?(20+Math.imul(3,this.wave)|0):(((((type===1)||(type===3))?5.5:3.7))+(this.wave*0.5))))*(((1+(this.wave*0.1))+(Math.imul(this.wave,this.wave)*0.05))))*Math.min(1.25,(this.wave*0.28)));
    let a=Object.assign(new Alien(),{type:type,sx:x,sy:y,t:(-at),path:path,hp:hp,wing:this.rnd.Next(100),x:(-500),y:(-500)});
    this.aliens.push(a);
    return a;
  }
  Squad(kind,at,small,mid){
    let from=this.aliens.length,more=Math.min(2,(this.wave/6|0));
    let s=(Math.imul(this.rnd.Next(2),2)-1|0),cx=this.F((-110),110),turn=this.F(0,6.283);
    {
      switch(kind){
        case 0:
          for(let i=(-3);(i<=3);i++){
            this.Put((((i===0)&&(this.wave>2))?0:(((i%2)===0)?mid:small)),(cx+Math.imul(i,80)),Math.imul((-Math.abs(i)),54),at,0);
          }
          break;
        case 1:
          for(let i=0;(i<(6+more|0));i++){
            this.Put((((i%2)===0)?small:mid),0,Math.imul((-i),84),at,1);
          }
          break;
        case 2:
          for(let i=0;(i<(6+more|0));i++){
            (this.Put(((i<2)?mid:small),0,Math.imul((-i),78),at,2).side=s);
          }
          break;
        case 3:
          this.Put(0,(cx*1.3),(-130),at,3);
          for(let i=0;(i<(6+more|0));i++){
            let a=this.Put((((i%2)===0)?small:mid),(cx*1.3),(-130),at,3);
            (a.orbR=118);
            (a.orbA=((i*6.2832)/((6+more|0))));
            (a.orbV=(s*0.9));
          }
          break;
        case 4:
          for(let r=0;(r<2);r++){
            for(let i=0;(i<(4+r|0));i++){
              (this.Put(((r===0)?mid:small),(((i-(((3+r|0))/2)))*128),Math.imul((-r),96),at,4).side=((r===0)?1:(-1)));
            }
          }
          break;
        case 5:
          this.Put(0,cx,(-50),at,0);
          for(let $i61=0,$a61=new Int32Array([(-1),1]);$i61<$a61.length;$i61++){
            let k=$a61[$i61];
            this.Put(mid,(cx+Math.imul(k,96)),0,at,0);
            this.Put(small,(cx+Math.imul(k,180)),(-60),at,0);
            if((this.wave>1)){
              this.Put(small,(cx+Math.imul(k,70)),(-140),at,0);
            }
          }
          break;
        default:
          for(let $i62=0,$a62=new Int32Array([(-1),1]);$i62<$a62.length;$i62++){
            let k=$a62[$i62];
            for(let i=0;(i<4);i++){
              (this.Put(((k<0)?small:mid),0,Math.imul((-i),80),at,6).side=k);
            }
          }
          break;
      }
    }
    let sum=0,most=((this.Firepower*this.Gap)*(((this.wave===1)?0.25:((this.wave===2)?0.43:Math.min(1.25,(0.42+(this.wave*0.045)))))));
    for(let i=from;(i<this.aliens.length);i++){
      (this.aliens[i].turn=turn);
      (sum+=this.aliens[i].hp);
    }
    if((this.stage>=0)){
      (most=((this.Firepower*this.Gap)*this.Tough));
    }
    for(let i=from;(i<this.aliens.length);i++){
      let a=this.aliens[i];
      if(((sum>most)||(this.stage>=0))){
        (a.hp=Math.max(1.35,((a.hp*most)/sum)));
      }
      (a.max=a.hp);
    }
  }
  StartWave(w){
    let lap=(((w-1|0))/5|0),next=Game.Tour[(((w-1|0))%Game.Tour.length)];
    if(((next!==this.scene)&&(w>1))){
      (this.veil=1);
    }
    (this.scene=next);
    this.Begin(w,((w%5)===0),(w/5|0),Game.Plan[((((w-1|0))%5)%4)],(5+(w/2|0)|0),(((lap%2)===0)?2:4),(((lap%2)===0)?1:3));
  }
  Begin(w,big,strength,plan,squads,small,mid){
    (this.wave=w);
    (this.tier=strength);
    (this.clearT=0);
    (this.paid=false);
    (this.intro=0);
    (this.shootT=3.2);
    (this.diveT=6);
    (this.ufoT=this.F(10,16));
    (this.rockT=this.F(6,10));
    this.aliens.length=0;
    (this.slipped=0);
    (this.metAt=0);
    (this.hits0=this.hits);
    (this.spat0=this.spat);
    if(big){
      (this.boss=true);
      (this.bmax=(this.bhp=((this.stage>=0)?Math.max((500+Math.imul(170,this.tier)|0),(this.Firepower*((34+Math.imul(7,this.tier)|0)))):Math.min((((430+Math.imul(330,this.tier)|0))*((1+(1.1*((this.tier-1|0)))))),Math.max(520,(this.Firepower*48))))));
      (this.bx=450);
      (this.by=(-170));
      (this.bt=0);
      (this.bState=0);
      (this.bTimer=2.4);
      (this.bCount=0);
      (this.bLaser=0);
      (this.bDrop=(this.bmax*0.5));
      (this.bAlive=new Array(Math.imul(Voxels.Boss.w,Voxels.Boss.h)).fill(false));
      for(let i=0;(i<this.bAlive.length);i++){
        (this.bAlive[i]=true);
      }
      this.Banner("MOTHERSHIP","Get clear when it lines up its laser",3);
      this.Snd(10,0.6,1,450);
      (this.total=1);
      return;
    }
    let n=Math.min(plan.length,squads);
    for(let i=0;(i<n);i++){
      this.Squad(plan[i],(0.9+(i*this.Gap)),small,mid);
    }
    for(let i=(((this.stage>=0)||(w<8))?1:2),guard=0;((i>0)&&(guard<200));guard++){
      let a=this.aliens[this.rnd.Next(this.aliens.length)];
      if(((a.type===0)||a.carry)){
        continue;
      }
      (a.carry=true);
      i--;
    }
    this.Banner(("WAVE "+(w)),((w===1)?"Shoot them down before they fly past":((w===2)?"Some ships will charge at you":((w===6)?"New fleet, tougher armour":""))),2.4);
    (this.total=Math.max(1,this.aliens.length));
  }
  get Near(){
    let n=0;
    for(let $i63=0,$a63=this.aliens;$i63<$a63.length;$i63++){
      let a=$a63[$i63];
      if(((!a.dead&&(a.y>(-20)))&&(a.y<1200))){
        n++;
      }
    }
    return n;
  }
  Step(real){
    if(((this.offer!==null)||this.won)){
      return;
    }
    let dt=real;
    if((this.hitstop>0)){
      (this.hitstop-=real);
      (dt=(real*0.06));
    }
    if(this.over){
      (this.overT+=real);
      (dt*=((this.overT<1.5)?0.3:0.8));
    }
    (this.shake=Math.max(0,(this.shake-(real*2.2))));
    (this.hurtFx=Math.max(0,(this.hurtFx-real)));
    (this.aberr=Math.max(0,(this.aberr-(real*2.2))));
    (this.hpShow=((this.hp>this.hpShow)?Math.min(this.hp,(this.hpShow+(real*90))):Math.max(this.hp,(this.hpShow-(real*45)))));
    (this.time+=dt);
    (this.banner=Math.max(0,(this.banner-dt)));
    if((this.comboT>0)){
      (this.comboT-=dt);
      if((this.comboT<=0)){
        (this.combo=0);
      }
    }
    (this.warp+=((((((!this.over&&(((this.clearT>0.5)||(this.intro<1.1))))?1:0))-this.warp))*Math.min(1,(dt*2.6))));
    (this.flow=(this.over?0.5:((1+(5.5*this.warp))+Game.Clamp(((-this.pvy)/580),(-0.35),0.8))));
    (this.scroll+=((this.flow*200)*dt));
    (this.veil=Game.Clamp((this.veil+((((this.stage<0)&&(this.clearT>1.7))?(dt*1.6):((-dt)*1.1)))),0,1));
    if(!this.over){
      this.Player(dt);
      this.SkillStep(dt);
    }
    this.Swarm(dt);
    if((this.over&&(this.overT>0.4))){
      (this.bLaser=0);
      (this.bState=0);
    }
    if(this.boss){
      this.BossStep(dt);
    }
    this.Ufo(dt);
    this.Rocks(dt);
    this.Shots(dt);
    this.Rockets(dt);
    this.Seekers(dt);
    this.Arsenal(dt);
    this.ElementStep(dt);
    this.Bombs(dt);
    this.Drops(dt);
    this.Fx(dt);
    $removeAll(this.aliens,((a)=>{
      return a.dead;
    }));
    $removeAll(this.shots,((a)=>{
      return a.dead;
    }));
    $removeAll(this.bombs,((a)=>{
      return a.dead;
    }));
    $removeAll(this.drops,((a)=>{
      return a.dead;
    }));
    $removeAll(this.rockets,((a)=>{
      return a.dead;
    }));
    $removeAll(this.rocks,((a)=>{
      return a.dead;
    }));
    if((((!this.over&&(this.wave>0))&&(this.aliens.length===0))&&!this.boss)){
      if((this.clearT===0)){
        (this.sent+=this.total);
        (this.missed+=this.slipped);
        let got=(1-(this.slipped/this.total));
        let all=(this.slipped===0);
        if(this.Alive){
          (this.hp=Math.min(this.MaxHp,((this.hp+((all?35:(10+(15*got)))))+Math.imul(12,this.skill[7]))));
        }
        let bonus=($round((Math.imul(25,this.wave)*got))*((all?20:10)));
        (this.score+=bonus);
        this.Snd(8,0.5,1,450);
        this.Banner((((this.stage>=0)&&(this.leg===(this.legs-1|0)))?"SECTOR CLEAR":(all?"PERFECT CLEAR":((got<0.5)?"WAVE OVER":"WAVE CLEAR"))),($s(($s(($s(((all?"":((this.slipped)+" got past     "))))+"+"))+$s($fmt(bonus,"N0"))))+" bonus"),1.8);
        (this.Tally+=$s(($s(($s(($s(($s(($s(($s(($s(($s(($s(($s(($s(($s(($s(("w"+(this.wave)))+" "))+((((got*100))|0))))+"% of "))+(this.total)))+" in "))+((this.intro|0))))+"s, met at "))+((((this.metAt/Math.max(1,(this.total-this.slipped|0))))|0))))+", hit "))+(((this.hits-this.hits0|0)))))+", shots "))+(((this.spat-this.spat0|0)))))+"; ")));
        for(let $i64=0,$a64=this.bombs;$i64<$a64.length;$i64++){
          let b=$a64[$i64];
          (b.dead=true);
          this.Sparks(b.x,b.y,6,160,Game.Danger);
        }
      }
      (this.clearT+=dt);
      if((((this.clearT>1.5)&&!this.paid)&&this.Alive)){
        (this.paid=true);
        if((this.AnyLeft&&(((this.stage<0)||((this.leg+1|0)<this.legs))))){
          this.tokens++;
          if((this.offer===null)){
            this.MakeOffer();
          }
        }
      }
      if(((this.clearT>2.4)&&(this.deadT<=0))){
        if((this.stage<0)){
          this.StartWave((this.wave+1|0));
        }else{
          if(((this.leg+1|0)<this.legs)){
            this.leg++;
            this.StartLeg();
          }else{
            (this.won=true);
          }
        }
      }
    }
  }
  Player(dt){
    if((this.deadT>0)){
      (this.deadT-=dt);
      if((this.deadT<=0)){
        this.Launch$1();
      }
      return;
    }
    (this.inv-=dt);
    (this.muzzle-=dt);
    let top=((this.megaT>0)?(this.topSpeed*0.58):this.topSpeed),gx=Game.Clamp(this.inX,(-1),1),gy=Game.Clamp(this.inY,(-1),1),l=Game.Len(gx,gy);
    if((l>1)){
      (gx/=l);
      (gy/=l);
    }
    if((this.enterT>0)){
      (this.enterT-=dt);
      let u=(Math.max(0,this.enterT)/1.3);
      (this.py=(1330-(370*((1-((u*u)*u))))));
      (this.pvx=(this.pvy=0));
    }else{
      let q=Math.min(1,(dt*14));
      (this.pvx+=((((gx*top)-this.pvx))*q));
      (this.pvy+=((((gy*top)-this.pvy))*q));
      (this.px+=(this.pvx*dt));
      (this.py+=(this.pvy*dt));
      if((this.px<50)){
        (this.px=50);
        (this.pvx=0);
      }
      if((this.px>850)){
        (this.px=850);
        (this.pvx=0);
      }
      if((this.py<170)){
        (this.py=170);
        (this.pvy=0);
      }
      if((this.py>1136)){
        (this.py=1136);
        (this.pvy=0);
      }
    }
    (this.lean+=(((((this.pvx/this.topSpeed)*0.26)-this.lean))*Math.min(1,(dt*10))));
    if((this.rnd.NextDouble()<(dt*90))){
      this.Sprk(((this.px+Math.imul(((Math.imul(this.rnd.Next(2),2)-1|0)),18))+this.F((-4),4)),(this.py+52),((-this.pvx)*0.15),(this.F(220,480)+(260*this.warp)),this.F(0.14,0.34),this.F(2,4),Game.Jet);
    }
    (this.fireT-=(dt*this.rate));
    (this.rocketT-=(dt*this.rate));
    this.SeekStep((dt*this.rate));
    if(this.MegaStep(dt)){
      return;
    }
    if((((this.fire&&(this.lv[4]>0))&&(this.rocketT<=0))&&(this.enterT<=0))){
      (this.rocketT=(0.95-(0.15*this.lv[4])));
      let n=((this.lv[4]>=3)?2:1);
      for(let $i65=0,$a65=new Int32Array([(-1),1]);$i65<$a65.length;$i65++){
        let s=$a65[$i65];
        for(let i=0;(i<n);i++){
          this.rockets.push(Object.assign(new Rocket(),{x:(this.px+Math.imul(s,((46+Math.imul(i,12)|0)))),y:((this.py+14)+Math.imul(i,14)),ang:((-1.571)+(s*((0.34+(i*0.3)))))}));
        }
      }
      this.Snd(4,0.12,2.1,this.px);
    }
    if((this.lv[2]>0)){
      (this.beamHit-=(dt*this.rate));
      if(this.fire){
        if((this.rnd.Next(3)===0)){
          this.Sprk((this.px+this.F((-9),9)),(this.py-46),this.F((-120),120),this.F((-300),(-60)),0.25,4,Game.DropCol[2]);
        }
        if((this.beamHit<=0)){
          (this.beamHit=0.1);
          if(((this.time-this.beamAt)>0.4)){
            this.Snd(19,0.34,this.F(0.95,1.05),this.px);
          }
          (this.beamAt=this.time);
          this.Snd(18,0.13,((0.94+(0.06*this.lv[2]))+this.F((-0.008),0.008)),this.px);
          this.Lance(this.px,(19+Math.imul(7,this.lv[2])|0),(0.35+(0.35*this.lv[2])));
          if(((this.boss&&(Math.abs((this.bx-this.px))<200))&&(this.by>0))){
            this.HitBoss(((((((this.px-this.bx))/13)+(Voxels.Boss.w/2)))|0),(this.by+80),(0.5+(0.5*this.lv[2])));
          }
          if((this.ufo&&(Math.abs((this.ufoX-this.px))<60))){
            this.HitUfo(1);
          }
        }
      }
    }
    if((this.lv[5]>0)){
      this.PrismStep((dt*this.rate));
    }
    if(((this.fire&&(this.fireT<=0))&&(this.enterT<0.5))){
      (this.fireT=(0.16-(0.02*this.lv[0])));
      (this.muzzle=0.07);
      let n=this.gun;
      for(let i=(-n);(i<=n);i++){
        let a=((i*((0.115-(this.gun*0.006))))+(this.lean*0.15));
        this.shots.push(Object.assign(new Shot(),{x:((this.px+Math.imul(i,5))+(this.lean*20)),y:((this.py-50)+Math.imul(Math.abs(i),7)),vx:(Game.Sin(a)*1000),vy:((-Game.Cos(a))*1000),core:(i===0)}));
      }
      this.Snd(0,0.17,this.F(0.8,0.9),this.px);
    }
  }
  Lance(x,half,dmg){
    for(let i=0;(i<this.aliens.length);i++){
      let a=this.aliens[i];
      if((((!a.dead&&(a.y>(-20)))&&(a.y<this.py))&&(Math.abs((a.x-x))<(half+24)))){
        this.HitAlien(a,dmg,0,(-700));
        if(((half>40)&&!a.dead)){
          this.Touch(a,true);
        }
      }
    }
    for(let $i66=0,$a66=this.rocks;$i66<$a66.length;$i66++){
      let r=$a66[$i66];
      if(((!r.dead&&(r.y<this.py))&&(Math.abs((r.x-x))<(half+r.R)))){
        this.HitRock(r,dmg);
      }
    }
    if((half>40)){
      for(let $i67=0,$a67=this.bombs;$i67<$a67.length;$i67++){
        let b=$a67[$i67];
        if(((!b.dead&&(b.y<this.py))&&(Math.abs((b.x-x))<(half+12)))){
          (b.dead=true);
          this.Sparks(b.x,b.y,5,180,Game.Danger);
        }
      }
    }
  }
  Hurt(dmg){
    if((((this.inv>0)||(this.deadT>0))||this.over)){
      return;
    }
    if(this.shield){
      (this.shield=false);
      (this.inv=1.2);
      (this.popAt=this.time);
      (this.popX=this.px);
      (this.popY=(this.py+6));
      for(let i=0;(i<26);i++){
        let a=(i*0.2417);
        this.Sprk((this.px+(Game.Cos(a)*92)),((this.py+6)+(Game.Sin(a)*92)),(Game.Cos(a)*this.F(120,380)),(Game.Sin(a)*this.F(120,380)),this.F(0.3,0.7),this.F(3,6),(((i%3)===0)?Game.White:Game.DropCol[3]));
      }
      this.Blow(this.px,this.py,1,Game.DropCol[3]);
      this.Shake(0.5);
      (this.aberr=0.5);
      this.Snd(6,0.5,1.6,this.px);
      return;
    }
    this.hits++;
    (this.hp-=((((dmg+Math.min(15,this.wave)))*((1-(0.08*this.skill[6]))))*this.hurtBy));
    if((this.hp>0)){
      (this.inv=1);
      (this.hurtFx=0.7);
      (this.aberr=0.5);
      this.Shake(0.7);
      (this.hitstop=0.05);
      (this.combo=0);
      this.Snd(6,0.55,1.3,this.px);
      this.Blow(this.px,this.py,0.5,Game.Danger);
      return;
    }
    (this.hp=0);
    this.lost++;
    this.lives--;
    (this.combo=0);
    (this.hurtFx=1);
    (this.aberr=1);
    this.Shake(1.2);
    (this.hitstop=0.16);
    (this.megaT=0);
    this.Snd(6,0.8,1,this.px);
    this.Snd(3,0.7,1.2,this.px);
    this.Shatter(Voxels.Ship,0,this.px,this.py,6,0,Game.Hull,Game.Trim,420,(-80),null);
    this.Blow(this.px,this.py,2.4,Game.Amber);
    for(let $i68=0,$a68=this.bombs;$i68<$a68.length;$i68++){
      let b=$a68[$i68];
      (b.dead=true);
    }
    if((this.lives<=0)){
      this.End("Out of ships");
    }else{
      (this.deadT=1.3);
    }
  }
  End(why){
    if(this.over){
      return;
    }
    (this.over=true);
    (this.overWhy=why);
    this.Snd(11,0.6,1,450);
  }
  Swarm(dt){
    (this.intro+=dt);
    if((this.aliens.length===0)){
      return;
    }
    if(!this.silent){
      (Audio.Tempo=(1+(0.12*((1-(this.aliens.length/this.total))))));
    }
    let quiet=true;
    for(let $i69=0,$a69=this.aliens;$i69<$a69.length;$i69++){
      let a=$a69[$i69];
      if((a.y>(-60))){
        (quiet=false);
      }
    }
    let fall=this.Fall,rush=((quiet&&(this.intro>1.5))?3.5:1);
    let charging=0;
    for(let $i70=0,$a70=this.aliens;$i70<$a70.length;$i70++){
      let a=$a70[$i70];
      let ice=((a.frost>0)&&a.ready);
      let ox=a.x,oy=a.y;
      (a.frost-=dt);
      (a.flash=Math.max(0,(a.flash-(dt*9))));
      if(!ice){
        (a.t+=((dt*rush)*(((a.chill>0)?0.62:1))));
      }
      let y=((a.sy-70)+(fall*a.t)),x=(450+a.sx);
      {
        switch(a.path){
          case 1:
            (x+=(Game.Sin(((y*0.0046)+a.turn))*280));
            break;
          case 2:
            (x+=(a.side*(((Game.Clamp(y,(-100),1100)*0.72)-360))));
            break;
          case 3:
            (x+=(Game.Cos((a.orbA+(a.t*a.orbV)))*a.orbR));
            (y+=((Game.Sin((a.orbA+(a.t*a.orbV)))*a.orbR)*0.85));
            break;
          case 4:
            (x+=((Game.Sin((a.t*1.25))*a.side)*95));
            break;
          case 6:
            (x+=((a.side*350)*Game.Cos((Game.Clamp(y,(-200),1300)*0.0042))));
            break;
          default:
            (x+=(Game.Sin(((a.t*0.9)+a.turn))*34));
            break;
        }
      }
      if((a.diveT>=0)){
        charging++;
        if(!ice){
          (a.diveT+=dt);
          let k=Game.Clamp((((a.diveT-0.45))*1.6),0,1);
          (a.offY+=((k*((190+Math.imul(this.wave,5)|0)))*dt));
          if((a.y<(this.py-150))){
            (a.offX+=((Game.Clamp((((this.px-a.x))*2),(-170),170)*k)*dt));
          }
        }
        if((this.rnd.NextDouble()<(dt*50))){
          this.Sprk((a.x+this.F((-14),14)),(a.y-20),0,this.F((-90),(-20)),0.4,3,Game.Fire);
        }
      }
      (a.x=(Game.Clamp((x+a.offX),42,858)+a.pullX));
      (a.y=((y+a.offY)+a.pullY));
      (a.ready=(a.y>0));
      let back=Math.exp(((-1.5)*dt));
      (a.pullX*=back);
      (a.pullY*=back);
      if(ice){
        (a.pullX+=(ox-a.x));
        (a.pullY+=(oy-a.y));
        (a.x=ox);
        (a.y=oy);
      }
      let inv1=(1/Math.max(dt,0.001));
      (a.rot+=(((Game.Clamp(((-Math.atan2((((a.x-ox))*inv1),Math.max(90,(((a.y-oy))*inv1))))*0.7),(-0.7),0.7)-a.rot))*Math.min(1,(dt*7))));
      if((oy<(-60))){
        (a.rot=0);
      }
      if((((this.Alive&&(this.inv<=0))&&(Math.abs((a.x-this.px))<44))&&(Math.abs((a.y-this.py))<42))){
        this.HitAlien(a,8,0,200);
        this.Hurt(25);
      }
      if((!a.dead&&(a.y>1270))){
        (a.dead=true);
        this.slipped++;
      }
    }
    $removeAll(this.aliens,((a)=>{
      return a.dead;
    }));
    if(((this.over||(this.aliens.length===0))||(this.intro<3))){
      return;
    }
    (this.shootT-=dt);
    (this.diveT-=dt);
    if(((this.deadT>0)||(this.enterT>0))){
      return;
    }
    if((this.shootT<=0)){
      (this.shootT=(Math.max(0.65,(1.75-(this.wave*0.07)))*this.F(0.7,1.3)));
      let v=(fall+95);
      let room=(Math.min(11,(4+(this.wave/2|0)|0))-this.bombs.length|0);
      let s=this.PickShip(40,(this.py-300),true);
      if(((s!==null)&&(room>0))){
        {
          let n;
          switch(s.type){
            case 0:
              n=((this.wave<8)?3:5);
              if((room<n)){
                this.Aim(s.x,(s.y+26),v,0);
              }else{
                for(let i=0;(i<n);i++){
                  let a=(1.571+(((i-(((n-1|0))/2)))*0.36));
                  this.Drip(s.x,(s.y+26),(Game.Cos(a)*v),(Game.Sin(a)*v),0);
                }
              }
              break;
            case 3:
              if((room>1)){
                for(let $i71=0,$a71=new Int32Array([(-1),1]);$i71<$a71.length;$i71++){
                  let k=$a71[$i71];
                  this.Drip(s.x,(s.y+22),0,v,Math.imul(k,46));
                }
              }
              break;
            case 2:
              if((this.wave<4)){
                this.Drip(s.x,(s.y+22),0,v,0);
              }else{
                this.Aim(s.x,(s.y+22),v,0);
              }
              break;
            default:
              this.Aim(s.x,(s.y+22),(v*1.08),0);
              break;
          }
        }
      }
    }
    if(((this.wave>=2)&&(this.diveT<=0))){
      (this.diveT=(Math.max(1.7,(4.6-(this.wave*0.18)))*this.F(0.7,1.3)));
      let a=((charging<(1+(this.wave/4|0)|0))?this.PickShip(60,(this.py-400),false):null);
      if((a!==null)){
        (a.diveT=0);
        this.Snd(4,0.35,1.2,a.x);
      }
    }
  }
  PickShip(top,bottom,cruisers){
    let pick=null;
    let n=0;
    for(let $i72=0,$a72=this.aliens;$i72<$a72.length;$i72++){
      let a=$a72[$i72];
      if(((((((!a.dead&&(a.frost<=0))&&(a.diveT<0))&&(a.y>top))&&(a.y<bottom))&&((cruisers||(a.type!==0))))&&(this.rnd.Next(++n)===0))){
        (pick=a);
      }
    }
    return pick;
  }
  Drip(x,y,vx,vy,sway){
    this.spat++;
    (this.peak=Math.max(this.peak,(this.bombs.length+1|0)));
    this.bombs.push(Object.assign(new Bomb(),{x:x,x0:x,y:y,vx:vx,vy:vy,sway:sway}));
    this.Snd(7,0.12,this.F(0.85,1.1),x);
  }
  Aim(x,y,v,off){
    let a=(Game.Clamp(Math.atan2((this.py-y),(this.px-x)),0.35,2.79)+off);
    this.Drip(x,y,(Game.Cos(a)*v),(Game.Sin(a)*v),0);
  }
  HitAlien(a,dmg,vx,vy){
    if(a.dead){
      return;
    }
    (a.hp-=((dmg*this.pow)*(((a.type===0)?this.Big:1))));
    if((a.hp<=0)){
      this.KillAlien(a,vx,vy);
      return;
    }
    (a.flash=Math.max(a.flash,0.7));
    this.Snd(1,0.2,this.F(0.9,1.1),a.x);
    this.Sparks(a.x,(a.y+16),4,220,Game.TAcc[a.type]);
  }
  KillAlien(a,vx,vy){
    (a.dead=true);
    this.Aftermath(a);
    this.kills++;
    (this.metAt+=a.y);
    this.combo++;
    this.AddCharge(((a.type===0)?0.1:0.03125));
    (this.comboT=2.2);
    (this.bestCombo=Math.max(this.bestCombo,this.combo));
    let big=(a.type===0);
    let pts=Math.imul(Math.imul(Game.TScore[a.type],this.Mult),(((a.diveT>=0)?3:1)));
    (this.score+=pts);
    this.Shatter(Game.TSpr[a.type],a.wing,a.x,a.y,Game.TCell[a.type],a.rot,Game.TCol[a.type],Game.TAcc[a.type],(big?340:250),(vy*0.2),null);
    this.Blow(a.x,a.y,(big?1.3:0.55),Game.Fire);
    this.Shake((big?0.4:0.15));
    (this.hitstop=Math.max(this.hitstop,(big?0.04:0.012)));
    this.Snd((big?3:2),0.5,(this.F(0.85,1.1)+Math.min(0.5,(this.combo*0.012))),a.x);
    if((big||(a.diveT>=0))){
      this.pops.push(Object.assign(new Popup(),{x:a.x,y:(a.y-12),text:$fmt(pts,"N0"),size:28,col:Game.Amber}));
    }
    if(a.carry){
      this.DropAt(a.x,a.y);
    }else{
      if((this.rnd.NextDouble()<((big?0.1:0.012)))){
        this.drops.push(Object.assign(new Drop(),{x:Game.Clamp(a.x,40,860),y:a.y,kind:(((this.hp<this.MaxHp)||this.shield)?7:3)}));
      }
    }
  }
  Full(k){
    return ((k===1)?(this.gun>=5):((k===3)?this.shield:((k!==7)&&(this.lv[k]>=3))));
  }
  static TakesSlot(k){
    return ((((k!==0)&&(k!==1))&&(k!==3))&&(k!==7));
  }
  get Aboard(){
    let n=0;
    for(let $i73=0,$a73=Game.Upgrades;$i73<$a73.length;$i73++){
      let i=$a73[$i73];
      if((Game.TakesSlot(i)&&(this.lv[i]>0))){
        n++;
      }
    }
    return n;
  }
  CanTake(k){
    return (!this.Full(k)&&(((!Game.TakesSlot(k)||(this.lv[k]>0))||(this.Aboard<this.Room))));
  }
  get Room(){
    return (6+this.skill[14]|0);
  }
  get AnyLeft(){
    for(let $i74=0,$a74=Game.Upgrades;$i74<$a74.length;$i74++){
      let i=$a74[$i74];
      if(((i!==3)&&this.CanTake(i))){
        return true;
      }
    }
    return false;
  }
  DropAt(x,y){
    let k=(this.AnyLeft?8:(this.shield?7:3));
    this.drops.push(Object.assign(new Drop(),{x:Game.Clamp(x,40,860),y:y,kind:k}));
  }
  MakeOffer(){
    let pool=[];
    for(let $i75=0,$a75=Game.Upgrades;$i75<$a75.length;$i75++){
      let i=$a75[$i75];
      if(this.CanTake(i)){
        pool.push(i);
      }
    }
    for(let i=(pool.length-1|0);(i>0);i--){
      let j=this.rnd.Next((i+1|0)),t=pool[i];
      (pool[i]=pool[j]);
      (pool[j]=t);
    }
    if((pool.length<3)){
      pool.push(7);
    }
    if((pool.length>3)){
      pool.splice(3,(pool.length-3|0));
    }
    (this.offer=new Int32Array(pool));
  }
  Choose(i){
    if((((this.offer===null)||(i<0))||(i>=this.offer.length))){
      return;
    }
    let k=this.offer[i];
    (this.offer=null);
    this.Gain(k);
    (this.inv=Math.max(this.inv,1));
    if(((--this.tokens>0)&&this.AnyLeft)){
      this.MakeOffer();
    }else{
      (this.tokens=0);
    }
  }
  Gain(k){
    let weapon=(((k!==1)&&(k!==3))&&(k!==7));
    this.Snd(5,0.55,1,this.px);
    this.Blow(this.px,this.py,0.6,Game.DropCol[k]);
    this.pops.push(Object.assign(new Popup(),{x:Game.Clamp(this.px,150,750),y:(this.py-74),text:($s(Game.DropName[k])+$s((((weapon&&(this.lv[k]>0))?(((this.lv[k]>=2)?" MAX":" UPGRADED")):"")))),size:28,col:Game.DropCol[k]}));
    if((k===1)){
      (this.gun=Math.min(5,(this.gun+1|0)));
    }else{
      if((k===3)){
        if(!this.shield){
          (this.shieldAt=this.time);
        }
        (this.shield=true);
      }else{
        if((k===7)){
          (this.hp=Math.min(this.MaxHp,((this.hp+50)+Math.imul(15,this.skill[12]))));
        }else{
          (this.lv[k]=Math.min(3,(this.lv[k]+1|0)));
        }
      }
    }
  }
  Rocks(dt){
    (this.rockT-=(dt*this.rocky));
    if((((((this.rocky>0)&&!this.boss)&&(this.clearT===0))&&(this.rocky>2))&&(this.rockT>3))){
      (this.rockT=3);
    }
    if(((((this.rockT<=0)&&!this.over)&&(this.clearT===0))&&!this.boss)){
      (this.rockT=(Math.max(3.5,(9-(this.wave*0.3)))*this.F(0.6,1.4)));
      let c=this.F(7,13);
      this.rocks.push(Object.assign(new Rock(),{x:this.F(70,830),y:(-70),vx:this.F((-34),34),vy:this.F(120,210),rot:this.F(0,6),vr:this.F((-1.4),1.4),cell:c,hp:(c*0.7)}));
    }
    for(let $i76=0,$a76=this.rocks;$i76<$a76.length;$i76++){
      let r=$a76[$i76];
      (r.x+=(r.vx*dt));
      (r.y+=(((r.vy+(60*((this.flow-1)))))*dt));
      (r.rot+=(r.vr*dt));
      (r.flash=Math.max(0,(r.flash-(dt*9))));
      if((r.y>1290)){
        (r.dead=true);
        continue;
      }
      if(((this.Alive&&(this.inv<=0))&&(Game.Len((r.x-this.px),(r.y-this.py))<(r.R+20)))){
        this.HitRock(r,99);
        this.Hurt(30);
      }
    }
  }
  HitRock(r,dmg){
    if(r.dead){
      return;
    }
    (r.hp-=dmg);
    (r.flash=0.6);
    if((r.hp>0)){
      this.Sparks(r.x,(r.y+(r.R*0.6)),3,200,Game.Cream);
      return;
    }
    (r.dead=true);
    (this.score+=Math.imul(25,this.Mult));
    this.Shatter(Voxels.Rock,0,r.x,r.y,r.cell,r.rot,Game.RockCol,Game.RockCol,230,0,null);
    this.Blow(r.x,r.y,0.45,Col.Hex(12097656));
    this.Shake(0.2);
    this.Snd(2,0.45,0.6,r.x);
  }
  Ufo(dt){
    if(!this.ufo){
      if(((this.over||this.boss)||(this.clearT>0))){
        return;
      }
      (this.ufoT-=dt);
      if((this.ufoT<=0)){
        (this.ufo=true);
        (this.ufoHp=(6+(this.wave*0.8)));
        let s=(Math.imul(this.rnd.Next(2),2)-1|0);
        (this.ufoX=((s>0)?(-70):970));
        (this.ufoV=(s*((120+Math.min(90,Math.imul(this.wave,6))|0))));
        (this.ufoT=this.F(15,23));
      }
      return;
    }
    (this.ufoX+=(this.ufoV*dt));
    (this.ufoFlash=Math.max(0,(this.ufoFlash-(dt*9))));
    (this.ufoSnd-=dt);
    if((this.ufoSnd<=0)){
      (this.ufoSnd=0.45);
      this.Snd(13,0.3,1,this.ufoX);
    }
    if(((this.ufoX<(-90))||(this.ufoX>990))){
      (this.ufo=false);
    }
  }
  HitUfo(d){
    if(!this.ufo){
      return;
    }
    (this.ufoHp-=d);
    (this.ufoFlash=0.8);
    if((this.ufoHp>0)){
      this.Snd(1,0.25,1,this.ufoX);
      return;
    }
    (this.ufo=false);
    this.AddCharge(0.2);
    let pts=Math.imul(Math.imul(100,this.rnd.Next(1,4)),this.Mult);
    (this.score+=pts);
    this.Shatter(Voxels.Saucer,0,this.ufoX,122,5,0,Game.UfoCol,Game.Cream,340,0,null);
    this.Blow(this.ufoX,122,1.3,Game.UfoCol);
    this.Shake(0.45);
    (this.hitstop=0.05);
    this.Snd(3,0.6,1.5,this.ufoX);
    this.pops.push(Object.assign(new Popup(),{x:Game.Clamp(this.ufoX,60,840),y:148,text:$fmt(pts,"N0"),size:40,col:Game.Amber}));
    this.drops.push(Object.assign(new Drop(),{x:Game.Clamp(this.ufoX,40,860),y:122,kind:(((this.hp<this.MaxHp)||this.shield)?7:3)}));
  }
  BossStep(dt){
    (this.bt+=dt);
    (this.bFlash=Math.max(0,(this.bFlash-(dt*9))));
    let angry=(this.bhp<(this.bmax*0.5));
    let goY=(285+(Game.Sin((this.bt*1.1))*26));
    (this.by+=(((goY-this.by))*Math.min(1,(dt*1.6))));
    if(this.over){
      return;
    }
    if((((this.Alive&&(this.inv<=0))&&(Math.abs((this.px-this.bx))<180))&&(Math.abs((this.py-this.by))<95))){
      this.Hurt(35);
    }
    if((this.bState!==2)){
      let go=((this.bState===1)?Game.Clamp(this.px,190,710):(450+(Game.Sin((this.bt*((angry?0.9:0.65))))*250))),v=((((this.bState===1)?290:340))*dt);
      (this.bx+=Game.Clamp((go-this.bx),(-v),v));
    }
    (this.bTimer-=dt);
    if(((this.deadT>0)&&(this.bState===0))){
      return;
    }
    if(((this.bState===0)&&(this.bTimer<=0))){
      let v=(235+Math.imul(18,this.tier)|0);
      let k=(this.bCount%3);
      if((k===0)){
        let n=Math.min(3,(1+this.tier|0));
        for(let i=(-n);(i<=n);i++){
          this.Drip((this.bx+Math.imul(i,26)),(this.by+78),Math.imul(i,74),v,0);
        }
      }else{
        if((k===1)){
          for(let $i77=0,$a77=new Int32Array([(-1),1]);$i77<$a77.length;$i77++){
            let s=$a77[$i77];
            for(let i=0;(i<Math.min(2,this.tier));i++){
              this.Aim((this.bx+Math.imul(s,165)),(this.by+70),((v+60)+Math.imul(i,45)),0);
            }
          }
        }else{
          let n=(7+Math.min(4,this.tier)|0);
          let o=this.F(0,0.3);
          for(let i=0;(i<n);i++){
            let a=(o+((i*3.1416)/n));
            this.Drip(this.bx,(this.by+60),((Game.Cos(a)*v)*0.8),((Game.Sin(a)*v)*0.8),0);
          }
        }
      }
      (this.bTimer=(((angry?1.05:1.4))/((1+(0.12*((this.tier-1|0)))))));
      if((++this.bCount>=5)){
        (this.bCount=0);
        (this.bState=1);
        (this.bTimer=1.5);
        this.Snd(10,0.35,1.5,this.bx);
      }
    }else{
      if(((this.bState===1)&&(this.bTimer<=0.5))){
        (this.bState=2);
        (this.bTimer=(0.5+((angry?1.5:1.1))));
        (this.bLaser=0);
      }else{
        if((this.bState===2)){
          if((this.bTimer<((angry?1.5:1.1)))){
            (this.bLaser=1);
            this.Shake(0.42);
            this.Snd(15,0.6,0.6,this.bx);
            for(let i=0;(i<2);i++){
              this.Sprk((this.bx+this.F((-60),60)),this.F((this.by+100),1200),this.F((-320),320),this.F(100,500),0.4,5,Game.Danger);
            }
            if(((this.Alive&&(this.py>this.by))&&(Math.abs((this.px-this.bx))<76))){
              this.Hurt(40);
            }
          }
          if((this.bTimer<=0)){
            (this.bState=0);
            (this.bTimer=0.8);
            (this.bLaser=0);
          }
        }
      }
    }
  }
  HitBoss(c,fromY,dmg){
    let s=Voxels.Boss;
    if(((!this.boss||(c<0))||(c>=s.w))){
      return false;
    }
    let r=Math.min((s.h-1|0),(Math.floor(((((fromY-this.by))/13)+(s.h/2)))|0));
    if((r<0)){
      return false;
    }
    let k=(Math.imul(r,s.w)+c|0);
    while(((k>=0)&&(((s.frames[0][k]===0)||!this.bAlive[k])))){
      (k-=s.w);
    }
    if((k<0)){
      return false;
    }
    let x=(this.bx+((((c+0.5)-(s.w/2)))*13)),y=(this.by+(((((k/s.w|0)+0.5)-(s.h/2)))*13));
    let core=(s.frames[0][k]===2);
    (dmg*=(this.pow*this.Big));
    (this.bhp-=(core?(dmg*1.6):dmg));
    (this.score+=Math.imul(5,this.Mult));
    (this.bFlash=Math.max(this.bFlash,(core?0.6:0.16)));
    this.AddCharge((0.0035*dmg));
    if((!core&&(this.rnd.NextDouble()<((140*dmg)/this.bmax)))){
      (this.bAlive[k]=false);
      this.AddCube(x,y,this.F((-160),160),this.F(40,260),12,Game.BossCol);
    }
    this.Sparks(x,y,(core?7:3),260,(core?Game.Cream:Game.BossCol));
    this.Snd(1,0.22,(core?1.5:this.F(0.7,0.9)),x);
    if((this.bhp<=this.bDrop)){
      (this.bDrop=(-1));
      this.DropAt(x,y);
    }
    if((this.bhp<=0)){
      this.BossDown();
    }
    return true;
  }
  BossDown(){
    if(!this.boss){
      return;
    }
    (this.boss=false);
    (this.bLaser=0);
    let pts=Math.imul(5000,this.tier);
    (this.score+=pts);
    (this.hitstop=0.35);
    this.Shake(1.3);
    (this.aberr=1.2);
    this.Shatter(Voxels.Boss,0,this.bx,this.by,13,0,Game.BossCol,Game.Cream,620,0,this.bAlive);
    this.Blow(this.bx,this.by,5,Game.Amber);
    this.Blow((this.bx-130),this.by,2,Game.BossCol);
    this.Blow((this.bx+130),this.by,2,Game.BossCol);
    for(let $i78=0,$a78=this.bombs;$i78<$a78.length;$i78++){
      let b=$a78[$i78];
      (b.dead=true);
    }
    (this.lives=Math.min(5,(this.lives+1|0)));
    this.Snd(3,1,0.8,this.bx);
    this.Snd(3,0.8,0.5,this.bx);
    this.pops.push(Object.assign(new Popup(),{x:this.bx,y:this.by,text:$fmt(pts,"N0"),size:64,col:Game.Amber}));
    this.pops.push(Object.assign(new Popup(),{x:Game.Clamp(this.px,110,790),y:(this.py-110),text:"EXTRA SHIP",size:28,col:Game.Mint}));
  }
  OnBoss(x,y,c){
    (c.v=(Math.floor(((((x-this.bx))/13)+(Voxels.Boss.w/2)))|0));
    let r=(Math.floor(((((y-this.by))/13)+(Voxels.Boss.h/2)))|0);
    if(((((!this.boss||(c.v<0))||(r<0))||(c.v>=Voxels.Boss.w))||(r>=Voxels.Boss.h))){
      return false;
    }
    let k=(Math.imul(r,Voxels.Boss.w)+c.v|0);
    return ((Voxels.Boss.frames[0][k]!==0)&&this.bAlive[k]);
  }
  Shots(dt){
    for(let $i79=0,$a79=this.shots;$i79<$a79.length;$i79++){
      let s=$a79[$i79];
      (s.x+=(s.vx*dt));
      (s.y+=(s.vy*dt));
      if((((s.y<(-30))||(s.x<(-10)))||(s.x>910))){
        (s.dead=true);
        continue;
      }
      let d=(s.core?1.5:0.75),w=(s.core?8:0);
      let c;
      if((this.ship===4)){
        let near=null;
        let bd=240;
        for(let $i80=0,$a80=this.aliens;$i80<$a80.length;$i80++){
          let a=$a80[$i80];
          if(((a.dead||(a.y>s.y))||(a.y<(-10)))){
            continue;
          }
          let l=Game.Len((a.x-s.x),(a.y-s.y));
          if(((l<bd)&&(Math.abs((a.x-s.x))<((s.y-a.y)+30)))){
            (bd=l);
            (near=a);
          }
        }
        if((near!==null)){
          let h=Math.atan2(s.vy,s.vx),g=(Math.atan2((near.y-s.y),(near.x-s.x))-h);
          (h+=Game.Clamp(g,((-4.2)*dt),(4.2*dt)));
          (s.vx=(Game.Cos(h)*1000));
          (s.vy=(Game.Sin(h)*1000));
        }
      }
      for(let $i81=0,$a81=this.aliens;$i81<$a81.length;$i81++){
        let a=$a81[$i81];
        if((((!a.dead&&(Math.abs((a.x-s.x))<((((a.type===0)?48:34))+w)))&&(Math.abs((a.y-s.y))<(((a.type===0)?36:27))))&&(((s.hit===null)||!s.hit.includes(a))))){
          if((this.ship===6)){
            if((s.hit===null)){
              (s.hit=[]);
            }
            (d*=(1-(0.3*s.hit.length)));
            s.hit.push(a);
            (s.dead=(s.hit.length>2));
          }else{
            (s.dead=true);
          }
          this.Flash(s.x,(a.y+16),(s.core?1:0.6));
          this.HitAlien(a,d,s.vx,s.vy);
          if(!a.dead){
            this.Touch(a,false);
          }
          break;
        }
      }
      if(s.dead){
        continue;
      }
      for(let $i82=0,$a82=this.rocks;$i82<$a82.length;$i82++){
        let r=$a82[$i82];
        if((!r.dead&&(Game.Len((r.x-s.x),(r.y-s.y))<(r.R+w)))){
          (s.dead=true);
          this.Flash(s.x,s.y,0.7);
          this.HitRock(r,d);
          break;
        }
      }
      if(s.dead){
        continue;
      }
      if(((this.ufo&&(Math.abs((this.ufoX-s.x))<46))&&(Math.abs((122-s.y))<22))){
        (s.dead=true);
        this.HitUfo(d);
        continue;
      }
      if(this.OnBoss(s.x,s.y,{get v(){return c;},set v($v){c=$v;}})){
        (s.dead=true);
        this.Flash(s.x,(s.y-14),(s.core?1.5:0.8));
        this.HitBoss(c,s.y,d);
      }
    }
  }
  Rockets(dt){
    for(let $i83=0,$a83=this.rockets;$i83<$a83.length;$i83++){
      let m=$a83[$i83];
      (m.t+=dt);
      let want=(-1.571),bd=560;
      let near=null;
      for(let $i84=0,$a84=this.aliens;$i84<$a84.length;$i84++){
        let a=$a84[$i84];
        if(((a.dead||(a.y<(-10)))||(a.y>m.y))){
          continue;
        }
        let d=Game.Len((a.x-m.x),(a.y-m.y));
        if((d<bd)){
          (bd=d);
          (near=a);
        }
      }
      if(((m.t>0.22)&&(near!==null))){
        (want=Math.atan2((near.y-m.y),(near.x-m.x)));
      }else{
        if(((m.t>0.22)&&this.boss)){
          (want=Math.atan2((this.by-m.y),(this.bx-m.x)));
        }
      }
      let turn=(2.9*dt),sp=Math.min(980,(170+(m.t*1250)));
      (m.ang+=Game.Clamp((want-m.ang),(-turn),turn));
      (m.x+=((Game.Cos(m.ang)*sp)*dt));
      (m.y+=((Game.Sin(m.ang)*sp)*dt));
      if((this.rnd.NextDouble()<(dt*70))){
        this.Sprk((m.x-(Game.Cos(m.ang)*26)),(m.y-(Game.Sin(m.ang)*26)),this.F((-26),26),this.F(60,190),this.F(0.2,0.45),this.F(2,4),Game.Amber);
      }
      if(((((m.y<(-40))||(m.x<(-40)))||(m.x>940))||(m.t>3))){
        (m.dead=true);
        continue;
      }
      let hit=false;
      let c;
      for(let $i85=0,$a85=this.aliens;$i85<$a85.length;$i85++){
        let a=$a85[$i85];
        if(((!a.dead&&(Math.abs((a.x-m.x))<36))&&(Math.abs((a.y-m.y))<32))){
          (hit=true);
        }
      }
      for(let $i86=0,$a86=this.rocks;$i86<$a86.length;$i86++){
        let r=$a86[$i86];
        if((!r.dead&&(Game.Len((r.x-m.x),(r.y-m.y))<(r.R+10)))){
          (hit=true);
        }
      }
      if(((this.ufo&&(Math.abs((this.ufoX-m.x))<50))&&(Math.abs((122-m.y))<28))){
        (hit=true);
        this.HitUfo(5);
      }
      if(this.OnBoss(m.x,m.y,{get v(){return c;},set v($v){c=$v;}})){
        (hit=true);
        this.HitBoss(c,m.y,5);
      }
      if(!hit){
        continue;
      }
      (m.dead=true);
      this.Blow(m.x,m.y,0.7,Game.Amber);
      this.Shake(0.2);
      this.Snd(2,0.35,0.55,m.x);
      for(let i=0;(i<this.aliens.length);i++){
        let a=this.aliens[i];
        if((!a.dead&&(Game.Len((a.x-m.x),(a.y-m.y))<88))){
          this.HitAlien(a,3.5,0,(-300));
        }
      }
      for(let $i87=0,$a87=this.rocks;$i87<$a87.length;$i87++){
        let r=$a87[$i87];
        if((Game.Len((r.x-m.x),(r.y-m.y))<(r.R+60))){
          this.HitRock(r,5);
        }
      }
    }
  }
  Bombs(dt){
    for(let $i88=0,$a88=this.bombs;$i88<$a88.length;$i88++){
      let b=$a88[$i88];
      (b.t+=dt);
      (b.x0+=(b.vx*dt));
      (b.x=(b.x0+(b.sway*Game.Sin((b.t*4)))));
      (b.y+=(b.vy*dt));
      if(((((b.y>1230)||(b.y<(-60)))||(b.x<(-60)))||(b.x>960))){
        (b.dead=true);
        continue;
      }
      if((((this.Alive&&(this.inv<=0))&&(Math.abs((b.x-this.px))<22))&&(Math.abs(((b.y-this.py)-4))<30))){
        (b.dead=true);
        this.Hurt(20);
      }
    }
  }
  Drops(dt){
    for(let $i89=0,$a89=this.drops;$i89<$a89.length;$i89++){
      let d=$a89[$i89];
      (d.t+=dt);
      let dx=(this.px-d.x),dy=(this.py-d.y),l=(Game.Len(dx,dy)+0.1);
      (d.y+=(150*dt));
      let reach=(190*((1+(0.4*this.skill[11]))));
      if((this.Alive&&(l<reach))){
        let k=(((420*((1+(0.25*this.skill[11]))))*((1-(l/reach))))*dt);
        (d.x+=((dx/l)*k));
        (d.y+=((dy/l)*k));
      }
      if((d.y>1240)){
        (d.dead=true);
      }
      if((!this.Alive||(l>62))){
        continue;
      }
      (d.dead=true);
      (this.score+=50);
      if(((d.kind===8)&&this.AnyLeft)){
        this.tokens++;
        this.Snd(9,0.6,1.2,this.px);
        if((this.offer===null)){
          this.MakeOffer();
        }
      }else{
        this.Gain(((d.kind===8)?7:d.kind));
      }
    }
  }
  AddCube(x,y,vx,vy,size,c){
    if((this.cn>=this.cubes.length)){
      return;
    }
    let q=new Cube();
    (q.x=x);
    (q.y=y);
    (q.vx=vx);
    (q.vy=vy);
    (q.size=size);
    (q.col=c);
    (q.rot=this.F(0,6));
    (q.vr=this.F((-9),9));
    (q.life=(q.max=this.F(0.9,2.2)));
    (this.cubes[this.cn++]=q.$k());
  }
  Shatter(s,fr,x,y,cell,rot,body,acc,power,vy,alive){
    let f=s.frames[(fr%s.frames.length)];
    let c=Game.Cos(rot),n=Game.Sin(rot);
    for(let j=0;(j<s.h);j++){
      for(let i=0;(i<s.w);i++){
        let k=(Math.imul(j,s.w)+i|0);
        if(((f[k]===0)||(((alive!==null)&&!alive[k])))){
          continue;
        }
        let lx=((((i+0.5)-(s.w/2)))*cell),ly=((((j+0.5)-(s.h/2)))*cell),ox=((lx*c)-(ly*n)),oy=((lx*n)+(ly*c));
        let l=(Game.Len(ox,oy)+4),p=(power*this.F(0.35,1.15));
        this.AddCube((x+ox),(y+oy),(((ox/l)*p)+this.F((-50),50)),((((oy/l)*p)+vy)+this.F((-50),50)),cell,((f[k]===1)?body:acc));
      }
    }
  }
  Flash(x,y,size){
    if((this.flashes.length>40)){
      this.flashes.splice(0,1);
    }
    this.flashes.push(Object.assign(new Blast(),{x:(x+this.F((-7),7)),y:(y+this.F((-7),7)),power:size}));
  }
  Blow(x,y,power,c){
    if((this.blasts.length>30)){
      this.blasts.splice(0,1);
    }
    this.blasts.push(Object.assign(new Blast(),{x:x,y:y,power:power,col:c}));
    this.Sparks(x,y,(((10+(26*power)))|0),(260+(130*power)),c);
    for(let i=0;(i<(3+(5*power)));i++){
      let a=this.F(0,6.283),s=(((60+(90*power)))*this.F(0.4,1.5));
      this.Sprk(x,y,(Game.Cos(a)*s),((Game.Sin(a)*s)+60),this.F(0.7,1.2),this.F(1.6,2.8),Game.Fire);
    }
  }
  Sprk(x,y,vx,vy,life,size,c){
    if((this.sn>=this.sparks.length)){
      return;
    }
    let p=new Spark();
    (p.x=x);
    (p.y=y);
    (p.vx=vx);
    (p.vy=vy);
    (p.life=(p.max=life));
    (p.size=size);
    (p.col=c);
    (this.sparks[this.sn++]=p.$k());
  }
  Sparks(x,y,n,sp,c){
    for(let i=0;(i<n);i++){
      let a=this.F(0,6.283),s=(sp*this.F(0.2,1.2));
      this.Sprk(x,y,(Game.Cos(a)*s),(Game.Sin(a)*s),this.F(0.18,0.6),this.F(2,4.2),c);
    }
  }
  Fx(dt){
    let drag=Math.exp(((-1.3)*dt)),sd=Math.exp(((-3.2)*dt));
    for(let i=0;(i<this.cn);i++){
      let q=this.cubes[i].$k();
      (q.life-=dt);
      if(((q.life<=0)||(q.y>1240))){
        (this.cubes[i--]=this.cubes[--this.cn]);
        continue;
      }
      (q.vx*=drag);
      (q.vy*=drag);
      (q.x+=(q.vx*dt));
      (q.y+=(((q.vy+(130*this.flow)))*dt));
      (q.rot+=(q.vr*dt));
      (this.cubes[i]=q.$k());
    }
    for(let i=0;(i<this.sn);i++){
      (this.sparks[i].life-=dt);
      if((this.sparks[i].life<=0)){
        (this.sparks[i--]=this.sparks[--this.sn].$k());
        continue;
      }
      (this.sparks[i].x+=(this.sparks[i].vx*dt));
      (this.sparks[i].y+=(this.sparks[i].vy*dt));
      (this.sparks[i].vx*=sd);
      (this.sparks[i].vy*=sd);
    }
    for(let i=(this.blasts.length-1|0);(i>=0);i--){
      (this.blasts[i].t+=dt);
      if((this.blasts[i].t>1.25)){
        this.blasts.splice(i,1);
      }
    }
    for(let i=(this.flashes.length-1|0);(i>=0);i--){
      (this.flashes[i].t+=dt);
      if((this.flashes[i].t>0.15)){
        this.flashes.splice(i,1);
      }
    }
    for(let i=(this.pops.length-1|0);(i>=0);i--){
      (this.pops[i].t+=dt);
      (this.pops[i].y-=(34*dt));
      if((this.pops[i].t>1)){
        this.pops.splice(i,1);
      }
    }
  }
  Gallery(){
    this.aliens.length=0;
    this.bombs.length=0;
    for(let i=0;(i<5);i++){
      this.aliens.push(Object.assign(new Alien(),{type:i,x:(150+Math.imul((i%3),300)|0),y:(640+Math.imul((i/3|0),170)|0),hp:9,ready:true,diveT:(-1)}));
    }
  }
  Pilot(){
    (this.fire=true);
    if((this.time<this.pilotT)){
      return;
    }
    (this.pilotT=(this.time+0.16));
    let wantX=this.px,wantY=960,bd=1E+09;
    for(let $i90=0,$a90=this.aliens;$i90<$a90.length;$i90++){
      let a=$a90[$i90];
      if(((a.y>(this.py-90))||(a.y<(-20)))){
        continue;
      }
      let d=((Math.abs((a.x-this.px))-(((a.type===0)?40:0)))-(a.y*0.25));
      if((d<bd)){
        (bd=d);
        (wantX=a.x);
      }
    }
    if(this.boss){
      (wantX=((this.bState===0)?(this.bx+(Game.Sin(this.time)*110)):((this.bx<450)?(this.bx+210):(this.bx-210))));
    }
    for(let $i91=0,$a91=this.drops;$i91<$a91.length;$i91++){
      let d=$a91[$i91];
      if((d.y>420)){
        (wantX=d.x);
        (wantY=Game.Clamp((d.y+40),720,1110));
      }
    }
    let best=1E+09;
    (this.inX=(this.inY=0));
    for(let ix=(-1);(ix<=1);ix++){
      for(let iy=(-1);(iy<=1);iy++){
        let cost=0,k=(((ix!==0)&&(iy!==0))?0.707:1);
        for(let $i92=0,$a92=new Float32Array([0.1,0.22,0.36,0.52]);$i92<$a92.length;$i92++){
          let t=$a92[$i92];
          let x=Game.Clamp((this.px+(((ix*k)*560)*t)),50,850),y=Game.Clamp((this.py+(((iy*k)*560)*t)),170,1136);
          for(let $i93=0,$a93=this.bombs;$i93<$a93.length;$i93++){
            let b=$a93[$i93];
            let d=Game.Len(((b.x+(b.vx*t))-x),(((b.y+(b.vy*t))-y)-4));
            if((d<64)){
              (cost+=(((64-d))*((1.1-t))));
            }
          }
          for(let $i94=0,$a94=this.aliens;$i94<$a94.length;$i94++){
            let a=$a94[$i94];
            let d=Game.Len((a.x-x),((a.y+(((this.Fall+(((a.diveT>0.4)?200:0))))*t))-y));
            if((d<115)){
              (cost+=(((115-d))*((1.1-t))));
            }
          }
          for(let $i95=0,$a95=this.rocks;$i95<$a95.length;$i95++){
            let r=$a95[$i95];
            let d=(Game.Len(((r.x+(r.vx*t))-x),((r.y+(r.vy*t))-y))-r.R);
            if((d<70)){
              (cost+=(((70-d))*((1.1-t))));
            }
          }
          if(((this.boss&&(this.bState>0))&&(Math.abs((x-this.bx))<105))){
            (cost+=(((105-Math.abs((x-this.bx))))*0.8));
          }
          if((t>0.5)){
            (cost+=(Game.Len((wantX-x),(((wantY-y))*0.6))*0.05));
          }
        }
        if((cost<best)){
          (best=cost);
          (this.inX=ix);
          (this.inY=iy);
        }
      }
    }
    if(((this.charge>=1)&&(((((this.Near>6)&&(this.intro>3)))||((this.boss&&(this.by>150))))))){
      this.Mega();
    }
  }
  static Stars(t,scroll,flow){
    if((Game.stars===null)){
      let q=new $Random(5);
      (Game.stars=new Float32Array(2800));
      for(let i=0;(i<Game.stars.length);i++){
        (Game.stars[i]=q.NextDouble());
      }
    }
    for(let i=0;(i<((R.OpenSky?700:0)));i++){
      let z=Game.stars[(Math.imul(i,4)+2|0)];
      (z=(0.06+((z*z)*0.94)));
      let len=((Math.max(0,(flow-0.9))*z)*24),x=((Game.stars[Math.imul(i,4)]*3000)-1050),y=((((((Game.stars[(Math.imul(i,4)+1|0)]*1500)+((scroll*z)*1.5)))%1500))-60);
      if(R.BehindPlanet(x,y)){
        continue;
      }
      let tw=(0.6+(0.4*Game.Sin(((t*((1+(3*Game.stars[(Math.imul(i,4)+3|0)]))))+i)))),s=(0.8+(2*z));
      let c=Col.Mix(Col.Hex(13623551),Col.Hex(16769732),Game.stars[(Math.imul(i,4)+3|0)]).A((((0.35+(0.65*z)))*tw)).Add();
      if((len>2)){
        R.Line$0(x,(y-len),x,y,s,c.A(0),c.Hot(1.2));
      }else{
        R.Rect((x-(s/2)),(y-(s/2)),s,s,c.Hot(((z>0.7)?1.6:1)));
      }
    }
    for(let i=0;(i<((R.OpenSky?22:0)));i++){
      let z=(0.25+(0.5*Game.stars[(Math.imul(i,4)+3|0)])),x=((Game.stars[(Math.imul(i,4)+2|0)]*2600)-850),y=((((((Game.stars[(Math.imul(i,4)+1|0)]*1500)+((scroll*z)*0.8)))%1500))-120),s=(((11+(20*z)))*((0.75+(0.25*Game.Sin(((t*2.3)+(i*1.9)))))));
      if(R.BehindPlanet(x,y)){
        continue;
      }
      let c=(((i%3)===0)?Col.Hex(16767168):(((i%3)===1)?Col.Hex(12901119):Col.Hex(16773340)));
      R.Glow(x,y,(s*0.16),c.Hot(2.2).Add());
      R.Glow(x,y,(s*0.8),c.Hot(0.16).Add());
    }
    for(let i=0;(i<26);i++){
      let x=((Game.stars[(Math.imul(i,4)+1|0)]*1300)-200),y=((((((Game.stars[Math.imul(i,4)]*1700)+(scroll*((4+(2*Game.stars[(Math.imul(i,4)+2|0)]))))))%1700))-250),len=(26+(34*flow));
      R.Line$0(x,(y-len),x,y,1.6,new Col().$c0(0,0,0,0),Col.Hex(12897496).A((0.06+(0.05*Math.min(5,flow)))).Add());
    }
  }
  static Sky(scroll,zone){
    let a=((zone|0)%4),b=(((a+1|0))%4);
    let k=(zone-(zone|0));
    R.Place(0,scroll,Col.Mix(Game.Tints[Math.imul(a,2)],Game.Tints[Math.imul(b,2)],k),Col.Mix(Game.Tints[(Math.imul(a,2)+1|0)],Game.Tints[(Math.imul(b,2)+1|0)],k));
  }
  Backdrop(){
    Game.Paint(this.scene,this.scroll);
  }
  static TitleBackdrop(t){
    Game.Sky((t*200),0);
  }
  static Title(t,mx,my){
    Voxels.Lights.length=0;
    Game.Stars(t,(t*200),1.2);
    Voxels.AddLight(mx,my,380,Game.Amber.Hot(1.1));
    Voxels.AddLight((450+(Game.Sin((t*0.7))*420)),(230+(Game.Cos((t*0.9))*120)),360,Col.Hex(16734920).Hot(1.1));
    R.Glow(450,250,520,Game.Tints[1].A(0.3).Add());
    Game.Spr(15,0,450,246,392,174,0,0,0.92);
    for(let i=(-4);(i<=4);i++){
      let k=((i===0)?0:(((i%2)===0)?1:2));
      let x=((450+Math.imul(i,88))+(Game.Sin((t*0.6))*30)),y=((560-Math.imul(Math.abs(i),22)|0)+(Game.Sin(((t*1.5)+(i*0.5)))*8));
      Game.Alienship(k,x,y,0,0,0);
    }
    R.Pic$1(10,0,450,643,230,46,0,new Col().$c0(0,0,0,0.8));
    Game.Band(934,992,0.55);
    Game.ShipAt(((((t/6))|0)%8),(450+(Game.Sin((t*0.45))*230)),1082,(Game.Cos((t*0.45))*0.14),t,1.2,1);
  }
  static Alienship(type,x,y,rot,flash,glow){
    if((glow>0)){
      R.Glow(x,y,((((type===0)?92:62))+(glow*20)),Game.Fire.A((0.1*glow)).Add());
    }
    let s=Game.TSize[type],c=Game.Cos(rot),n=Game.Sin(rot),fl=(0.85+(0.15*Game.Sin(((R.Time*50)+x))));
    for(let $i96=0,$a96=Game.TJet[type];$i96<$a96.length;$i96++){
      let o=$a96[$i96];
      let jy=((-Game.TBack[type])*s);
      let jx=(x+((o*s)*c)),jz=(y+((o*s)*n)),jl=(19*fl);
      let jf=(((((R.Time*26)+(x*0.1))+(o*9)))|0);
      R.Pic$1(30,jf,(jx-((((jy-jl)+4))*n)),(jz+((((jy-jl)+4))*c)),11,jl,(rot+3.1416),Game.TAcc[type].Hot(1.15).Add());
      R.Pic$1(30,jf,(jx-((((jy-(jl*0.5))+4))*n)),(jz+((((jy-(jl*0.5))+4))*c)),6,(jl*0.5),(rot+3.1416),Col.Mix(Game.White,Game.TAcc[type],0.35).Hot(1.1).Add());
    }
    Game.Spr(type,(3+($round((Game.Clamp((rot/0.5),(-1),1)*3))|0)|0),x,y,s,s,(rot*0.6),flash,1.5);
  }
  static Spr(id,frame,x,y,hw,hh,rot,flash,bright){
    if((id!==15)){
      R.Pic$1(id,frame,x,y,hw,hh,rot,new Col().$c0(bright,bright,bright,1));
    }
    let c=(Game.Cos(rot)*0.6),n=(Game.Sin(rot)*0.6),ax=(hw*c),ay=(hw*n),bx=((-hh)*n),by=(hh*c);
    if((id===15)){
      R.Pic$0(id,frame,x,y,hw,hh,rot,Game.Tone(((x-ax)-bx),((y-ay)-by),bright),Game.Tone(((x+ax)-bx),((y+ay)-by),bright),Game.Tone(((x+ax)+bx),((y+ay)+by),bright),Game.Tone(((x-ax)+bx),((y-ay)+by),bright));
    }
    if((flash>0)){
      R.Pic$1(id,frame,x,y,hw,hh,rot,new Col().$c0(1.5,1.4,1.3,0).Hot(flash));
    }
  }
  static Tone(x,y,k){
    let l=Voxels.Lit(x,y);
    let m=Math.max(l.r,Math.max(l.g,l.b));
    if((m>0.9)){
      (l=l.Hot((0.9/m)));
    }
    return new Col().$c0((k+(l.r*0.8)),(k+(l.g*0.8)),(k+(l.b*0.8)),1);
  }
  Wounds(){
    let s=Voxels.Boss;
    for(let pass=0;(pass<2);pass++){
      for(let k=0;(k<this.bAlive.length);k++){
        if((this.bAlive[k]||(s.frames[0][k]===0))){
          continue;
        }
        let x=(this.bx+(((((k%s.w)+0.5)-(s.w/2)))*13)),y=(this.by+(((((k/s.w|0)+0.5)-(s.h/2)))*13)),j=Game.Sin((k*12.9)),m=Game.Sin((k*78.2));
        (x+=(j*8));
        (y+=(m*8));
        if((pass===0)){
          R.Pic$1(14,k,x,y,(25+(j*7)),(25+(j*7)),k,new Col().$c0(0.02,0.01,0.02,1.6));
        }else{
          if(((k%3)===0)){
            R.Pic$1(14,(k+1|0),x,y,(20+(m*8)),(20+(m*8)),(k+(this.time*j)),Game.Fire.Hot((0.5+(0.7*Math.abs(Game.Sin(((this.time*4)+(k*1.7))))))).Add());
          }
        }
      }
    }
  }
  static DrawShield(x,y,t,grown,fade){
    let s=(104*grown),w=(s*((1+(0.02*Game.Sin((t*3.1)))))),h=(s*((1+(0.02*Game.Sin(((t*3.1)+2.1)))))),k=(fade*((1+(0.08*Game.Sin((t*4))))));
    let c=Game.DropCol[3];
    R.Glow(x,y,(150*grown),c.Hot((0.12*fade)).Add());
    R.Pic$1(27,1,x,y,w,h,(t*0.45),Game.White.Hot((0.75*k)).Add());
    R.Pic$1(27,1,x,y,h,w,(2-(t*0.32)),Game.White.Hot((0.45*k)).Add());
    R.Pic$1(27,0,x,y,w,h,0,Game.White.Hot(k).A(fade));
    if((fade>=1)){
      R.Arc(x,y,(s*0.885),3,(t*1.7),0.8,Game.White.Hot(0.7).Add());
    }
  }
  static ShipAt(ship,x,y,lean,t,thrust,size){
    let jc=Fleet.Trail[ship];
    let fl=(((0.85+(0.15*Game.Sin((t*60)))))*thrust),a=(lean*0.55),c=Game.Cos(a),n=Game.Sin(a),r=(Fleet.Size(ship)*size);
    let jet=Fleet.Jets[ship];
    for(let j=0;(j<jet.length);(j+=3)){
      for(let $i97=0,$a97=new Int32Array([(-1),1]);$i97<$a97.length;$i97++){
        let s=$a97[$i97];
        if(((jet[j]===0)&&(s>0))){
          continue;
        }
        let k=(jet[(j+2|0)]*size),ox=((s*jet[j])*size),oy=(jet[(j+1|0)]*size),ex=((x+(ox*c))-(oy*n)),ey=((y+(ox*n))+(oy*c)),h=((40*fl)*k);
        let jf=(((((t*34))|0)+j|0)+s|0);
        R.Glow((ex-(n*6)),(ey+(c*6)),((34*k)*Math.min(1.6,fl)),jc.Hot(0.6).Add());
        R.Pic$1(30,jf,(ex-(n*(((h*1.15)-5)))),(ey+(c*(((h*1.15)-5)))),(19*k),(h*1.15),a,jc.Hot(2.6).Add());
        R.Pic$1(30,(jf+1|0),(ex-(n*(((h*0.55)-5)))),(ey+(c*(((h*0.55)-5)))),(10*k),(h*0.55),a,Game.White.Hot(1.8).Add());
      }
    }
    Game.Spr(Fleet.Pic(ship),(3+($round((Game.Clamp((lean/0.26),(-1),1)*3))|0)|0),x,y,r,r,a,0,1.08);
  }
  static RocketAt(m,t){
    let c=Game.Cos(m.ang),n=Game.Sin(m.ang),a=(m.ang+1.571),fl=(24+(5*Game.Sin(((t*70)+m.x))));
    R.Pic$1(10,0,(m.x-(c*32)),(m.y-(n*32)),9,fl,a,Game.Amber.Hot(2.2).Add());
    R.Glow((m.x-(c*22)),(m.y-(n*22)),26,Game.Amber.A(0.6).Add());
    Game.Spr(9,0,m.x,m.y,13,26,a,0,1.1);
  }
  Draw(){
    let L=Voxels.Lights;
    L.length=0;
    if((this.scene===4)){
      Game.Wrecks(this.time,this.scroll);
    }
    if((this.veil>0)){
      R.Rect((-1600),(-80),4100,1360,new Col().$c0(0.012,0.012,0.035,1).A(this.veil));
    }
    Game.Stars(this.time,this.scroll,this.flow);
    let lively=0;
    for(let $i98=0,$a98=this.blasts;$i98<$a98.length;$i98++){
      let b=$a98[$i98];
      let k=(1-(b.t/0.7));
      if((k<=0)){
        continue;
      }
      lively++;
      Voxels.AddLight(b.x,b.y,(150+(170*b.power)),b.col.Hot((((1.9*k)*k)*Math.min(1.4,(0.5+b.power)))));
      if((b.power>0.8)){
        R.Wave(b.x,b.y,(b.t*((240+(210*b.power)))),((11*Math.min(2.4,b.power))*k));
      }
    }
    for(let $i99=0,$a99=this.shots;$i99<$a99.length;$i99++){
      let s=$a99[$i99];
      if(s.core){
        Voxels.AddLight(s.x,s.y,130,Fleet.Bolt[this.ship].Hot(0.7));
      }
    }
    for(let $i100=0,$a100=this.bombs;$i100<$a100.length;$i100++){
      let b=$a100[$i100];
      Voxels.AddLight(b.x,b.y,90,Game.Danger.Hot(0.6));
    }
    for(let $i101=0,$a101=this.rockets;$i101<$a101.length;$i101++){
      let m=$a101[$i101];
      Voxels.AddLight(m.x,(m.y+20),90,Game.Amber.Hot(0.7));
    }
    if((this.muzzle>0)){
      Voxels.AddLight(this.px,(this.py-60),140,Game.Fire.Hot(0.32));
    }
    this.LaserLights();
    this.ArsenalLights();
    this.ExoticLights();
    this.DartLights();
    let beam=((((this.lv[2]>0)&&(this.megaT<=0))&&this.fire)&&this.Alive);
    if(beam){
      for(let y=60;(y<this.py);(y+=110)){
        Voxels.AddLight(this.px,y,210,Game.DropCol[2].Hot(1.2));
      }
    }
    if((this.bLaser>0)){
      for(let y=this.by;(y<1200);(y+=110)){
        Voxels.AddLight(this.bx,y,260,Game.Danger.Hot(1.3));
      }
    }
    for(let $i102=0,$a102=this.blasts;$i102<$a102.length;$i102++){
      let b=$a102[$i102];
      let u=(b.t/1.25);
      if(((b.power<0.5)||(u<0.12))){
        continue;
      }
      let lq=Voxels.Lit(b.x,b.y);
      let s=(((44+(52*b.power)))*((0.8+(0.7*u)))),al=((0.46*Math.min(1,(((u-0.12))*7)))*((1-u)));
      for(let i=0;(i<2);i++){
        R.Pic$1(14,(i+(b.y|0)|0),(b.x+((((Math.imul(i,2)-1|0))*s)*0.22)),((b.y+((60*this.flow)*b.t))+Math.imul(i,9)),s,s,((b.x+Math.imul(i,2))+(b.t*((i-0.5)))),new Col().$c0((((0.1+(lq.r*0.1)))*al),(((0.08+(lq.g*0.1)))*al),(((0.13+(lq.b*0.1)))*al),al));
      }
    }
    this.DrawPools();
    for(let $i103=0,$a103=this.rocks;$i103<$a103.length;$i103++){
      let r=$a103[$i103];
      Game.Spr(8,(((r.cell*100))|0),r.x,r.y,(r.R*1.32),(r.R*1.32),r.rot,r.flash,1.1);
    }
    for(let $i104=0,$a104=this.aliens;$i104<$a104.length;$i104++){
      let a=$a104[$i104];
      if((((a.y<(-60))||(a.x<(-60)))||(a.x>960))){
        continue;
      }
      if((a.tox>0)){
        R.Glow(a.x,a.y,74,Game.Venom.Hot((0.45+(0.15*Game.Sin((this.time*12))))).Add());
      }
      if(a.carry){
        let g=(0.5+(0.5*Game.Sin(((this.time*6)+a.wing))));
        R.Glow(a.x,a.y,88,Game.DropCol[8].Hot((0.2+(0.22*g))).Add());
        R.Ring(a.x,a.y,48,1.2,Game.DropCol[8].Hot((0.1+(0.3*g))).Add());
      }
      R.Glow(a.x,a.y,(Game.TSize[a.type]*1.75),new Col().$c0(0,0,0,0.62));
      Game.Alienship(a.type,a.x,(a.y+(((a.diveT<0)?(Game.Sin(((this.time*2.4)+a.wing))*3):0))),a.rot,a.flash,((a.diveT>=0)?1:0));
      if((a.frost>0)){
        this.DrawFrozen(a);
      }
    }
    if(this.ufo){
      R.Glow(this.ufoX,122,95,Game.UfoCol.A(0.1).Add());
      Game.Spr(7,0,this.ufoX,122,60,40,(Game.Sin((this.time*3))*0.08),this.ufoFlash,(1.1+(0.15*Game.Sin((this.time*16)))));
    }
    if(this.boss){
      let ch=((this.bState===1)?(0.5+(0.5*Game.Sin((this.time*30)))):((this.bState===2)?1:(0.35+(0.1*Game.Sin((this.time*4)))))),end=1320;
      if(((this.bState===1)||(((this.bState===2)&&(this.bLaser===0))))){
        let wd=((this.bState===2)?150:(40+(110*Game.Clamp((1.5-this.bTimer),0,1))));
        R.Quad((this.bx-(wd/2)),(this.by+60),(this.bx+(wd/2)),(this.by+60),(this.bx+(wd/2)),end,(this.bx-(wd/2)),end,Game.Danger.A((0.1+(0.16*ch))),Game.Danger.A((0.06+(0.1*ch))));
      }
      if((this.bLaser>0)){
        Game.Ray(this.bx,(this.by+40),end,(66+(Game.Sin((this.time*70))*6)),Game.Danger);
      }
      R.Glow(this.bx,this.by,330,new Col().$c0(0,0,0,0.6));
      R.Glow(this.bx,this.by,330,Game.BossCol.A(0.06).Add());
      Game.Spr(6,(this.tier-1|0),this.bx,this.by,240,150,0,Math.min(0.14,(this.bFlash*0.3)),0.92);
      R.Glow(this.bx,(this.by+6),(70+(50*ch)),Col.Mix(Game.Danger,Game.White,(ch*0.6)).Hot((0.15+(0.9*ch))).Add());
      this.Wounds();
    }
    for(let i=0;(i<this.cn);i++){
      let q=this.cubes[i];
      let k=(q.life/q.max),s=(q.size*Math.min(1,(k*3))),c=((Game.Cos(q.rot)*s)*0.5),n=((Game.Sin(q.rot)*s)*0.5),hot=Math.max(0,(1-(((q.max-q.life))*2.6)));
      let sh=Col.Mix(q.col,Col.Hex(7106162),0.72),b=Col.Mix(sh.Hot(0.6),Game.Fire.Hot(1.5),(hot*0.8)),d=Col.Mix(sh.Hot(0.14),Game.Fire.Hot(0.6),(hot*0.6));
      (b.a=(d.a=1));
      let sp=(0.35+(0.65*Math.abs(Game.Sin((q.rot*1.7)))));
      (c*=1.25);
      (n*=1.25);
      (sp*=0.6);
      R.Tri((q.x+c),(q.y+n),b.$k(),((q.x-(c*0.5))-(n*sp)),((q.y-(n*0.5))+(c*sp)),d.$k(),((q.x-(c*0.7))+((n*sp)*0.6)),((q.y-(n*0.7))-((c*sp)*0.6)),b.Hot(0.6));
      if((hot>0.1)){
        R.Glow(q.x,q.y,(q.size*1.8),Game.Fire.Hot((hot*0.6)).Add());
      }
    }
    for(let $i105=0,$a105=this.drops;$i105<$a105.length;$i105++){
      let d=$a105[$i105];
      let c=Game.DropCol[d.kind];
      let y=(d.y+(Game.Sin((d.t*5))*3)),r=27;
      Voxels.AddLight(d.x,y,120,c);
      R.Glow(d.x,y,74,c.A(0.45).Add());
      if((d.kind===8)){
        (r=31);
        R.Glow(d.x,y,120,c.Hot((0.35+(0.15*Game.Sin((d.t*7))))).Add());
      }
      R.Disc(d.x,y,r,Game.Ink.A(0.75));
      R.Pic$1(12,0,d.x,y,(r*1.2),(r*1.2),0,c.Hot(1.25));
      Game.Icon(d.kind,d.x,y,c.Hot(1.2));
    }
    for(let $i106=0,$a106=this.shots;$i106<$a106.length;$i106++){
      let s=$a106[$i106];
      Game.Bolt$1(s,this.time,this.ship);
    }
    for(let $i107=0,$a107=this.rockets;$i107<$a107.length;$i107++){
      let m=$a107[$i107];
      Game.RocketAt(m,this.time);
    }
    this.DrawArsenal();
    this.DrawExotics();
    this.DrawDarts();
    this.DrawLasers();
    if(beam){
      Game.Ray(this.px,(-80),(this.py-46),((9+(5.5*this.lv[2]))+(Game.Sin((this.time*80))*2)),Game.DropCol[2]);
    }
    for(let $i108=0,$a108=this.bombs;$i108<$a108.length;$i108++){
      let b=$a108[$i108];
      let w=(10+(Game.Sin((b.t*16))*1.2));
      R.Glow(b.x,b.y,46,new Col().$c0(0,0,0,0.95));
      R.Glow(b.x,b.y,30,new Col().$c0(0,0,0,0.75));
      R.Glow(b.x,b.y,34,Game.Danger.A(0.5).Add());
      R.Pic$1(10,0,(b.x-(b.vx*0.03)),(b.y-(b.vy*0.035)),8,24,(Math.atan2(b.vy,b.vx)+1.571),Game.Fire.Hot(1.2).Add());
      R.Pic$1(11,0,b.x,b.y,(w*2.5),(w*2.5),(b.t*5),Game.White.Hot(1.3));
    }
    let pop=(((this.time-this.popAt))/0.4);
    if(((pop>=0)&&(pop<1))){
      Game.DrawShield(this.popX,this.popY,this.time,(1+(0.75*Math.sqrt(pop))),(((1-pop))*((1-pop))));
    }
    if((this.Alive&&((((this.inv<=0)||(this.enterT>0))||(((((this.inv*12))|0)%2)===0))))){
      R.Glow(this.px,this.py,105,new Col().$c0(0,0,0,0.5));
      Game.ShipAt(this.ship,this.px,this.py,this.lean,this.time,Game.Clamp(((1-(this.pvy/900))+(this.warp*1.1)),0.5,2.4),1);
      if((this.muzzle>0)){
        R.Glow((this.px+(this.lean*24)),(this.py-62),34,Game.Fire.Hot(0.9).Add());
        R.Glow((this.px+(this.lean*24)),(this.py-62),15,Game.White.Hot(1.2).Add());
      }
      if(this.shield){
        let g=Math.max(0,(this.time-this.shieldAt));
        Game.DrawShield(this.px,(this.py+6),this.time,(1-((Math.exp(((-9)*g))*Math.cos((g*16))))),1);
      }
    }
    for(let $i109=0,$a109=this.flashes;$i109<$a109.length;$i109++){
      let b=$a109[$i109];
      let k=(1-(b.t/0.15)),z=(((30+(24*((1-k)))))*b.power);
      R.Pic$1(26,(((b.x+b.y))|0),b.x,b.y,(z*1.5),(z*1.5),b.x,Game.Fire.Hot((1.1*k)).Add());
      R.Glow(b.x,b.y,(z*0.8),Game.FireIn.Hot((1.1*k)).Add());
    }
    let crowd=(1/((1+(0.1*Math.max(0,(lively-2|0))))));
    for(let $i110=0,$a110=this.blasts;$i110<$a110.length;$i110++){
      let b=$a110[$i110];
      if((b.t>=0.7)){
        continue;
      }
      let k=(1-(b.t/0.7)),r=(b.t*((150+(170*b.power)))),q=((crowd*k)*k),grow=Math.sqrt((b.t/0.7));
      if((b.power>0.3)){
        let at=Math.min(6.999,((b.t/0.7)*7)),mix=(at-(at|0)),s=(((50+(54*b.power)))*((0.72+(0.5*grow)))),an=(b.x+(b.t*0.5));
        let body=Col.Mix(b.col,Game.Fire,0.3).Hot((1.2*((0.45+(0.55*crowd))))),heart=Col.Mix(Game.FireIn,Game.Amber,0.45).Hot((0.9*crowd));
        (body.a=0.4);
        R.Glow(b.x,b.y,(s*2.1),b.col.Hot((0.2*q)).Add());
        for(let i=0;(i<2);i++){
          let m=((i===0)?(1-mix):mix);
          R.Pic$1(28,((at|0)+i|0),b.x,b.y,s,s,an,body.A(m));
        }
        for(let i=0;(i<2);i++){
          let m=((i===0)?(1-mix):mix);
          R.Pic$1(28,((8+(at|0)|0)+i|0),b.x,b.y,s,s,an,heart.Hot(m).Add());
        }
      }
      let bs=(((46+(92*b.power)))*((0.6+(0.9*grow))));
      R.Pic$1(26,(((b.x+b.y))|0),b.x,b.y,bs,bs,b.y,b.col.Hot(((0.6*q)*k)).Add());
      R.Pic$1(26,((b.x|0)+1|0),b.x,b.y,(bs*0.62),(bs*0.62),b.x,Game.FireIn.Hot((((0.6*q)*k)*k)).Add());
      if((b.t<0.16)){
        let f=(crowd*((1-(b.t/0.16)))),z=(54+(80*b.power));
        R.Glow(b.x,b.y,(z*0.9),Game.FireIn.Hot((0.8*f)).Add());
        R.Glow(b.x,b.y,(34+(40*b.power)),Game.White.Hot((0.55*f)).Add());
      }
      if((b.power>0.8)){
        R.Ring(b.x,b.y,r,(1+((5*k)*Math.min(2,b.power))),b.col.Hot((((0.8*k)*k)*crowd)).Add());
      }
    }
    for(let i=0;(i<this.sn);i++){
      let p=this.sparks[i].$k();
      let k=(p.life/p.max),t=0.03;
      R.Line$0((p.x-(p.vx*t)),(p.y-(p.vy*t)),(p.x+(p.size*0.3)),(p.y+(p.size*0.3)),((p.size*k)+0.4),p.col.A(0),p.col.Hot((1.7*k)).Add());
    }
    for(let $i111=0,$a111=this.pops;$i111<$a111.length;$i111++){
      let p=$a111[$i111];
      let k=Math.min(1,(((1-p.t))*4)),z=(p.size*((1+(0.4*Math.max(0,(1-(p.t*8)))))));
      R.Text(p.text,(p.x+(z*0.05)),((p.y-(z/2))+(z*0.07)),z,Game.Ink.A((0.75*k)),0);
      R.Text(p.text,(p.x-(z*0.03)),((p.y-(z/2))-(z*0.02)),z,Game.Ink.A((0.45*k)),0);
      R.Text(p.text,p.x,(p.y-(z/2)),z,p.col.A(k),0);
    }
  }
  static Ray(x,y0,y1,w,c){
    let dir=((y0<0)?(-1):1),t=R.Time,len=(y1-y0);
    if((len<2)){
      return;
    }
    let n=Math.max(2,(((len/38))|0));
    let e=new Float32Array((n+1|0)),u=new Float32Array((n+1|0));
    for(let i=0;(i<=n);i++){
      let y=(y0+((len*i)/n)),from=((dir<0)?(y1-y):(y-y0));
      (u[i]=Math.min(1,(from/(((w*1.2)+14)))));
      (e[i]=((1+(0.2*Game.Sin(((y*0.021)-((dir*t)*24)))))+(0.12*Game.Sin(((y*0.057)-((dir*t)*43))))));
    }
    for(let k=0;(k<3);k++){
      for(let i=0;(i<n);i++){
        let a=(y0+((len*i)/n)),b=(y0+((len*((i+1|0)))/n));
        if((k===0)){
          R.Lane(x,a,x,b,(w*7.5),c.Hot(((0.5*e[i])*u[i])).Add(),c.Hot(((0.5*e[(i+1|0)])*u[(i+1|0)])).Add());
        }else{
          if((k===1)){
            R.Lane(x,a,x,b,(w*3.7),c.Hot((1.55*e[i])).A(u[i]),c.Hot((1.55*e[(i+1|0)])).A(u[(i+1|0)]));
          }else{
            R.Lane(x,a,x,b,((w*2.1)*((1+(0.05*Game.Sin((t*90)))))),Game.White.Hot((1.75*e[i])).A(u[i]),Game.White.Hot((1.75*e[(i+1|0)])).A(u[(i+1|0)]));
          }
        }
      }
    }
    R.Glow(x,y1,(w*(((w>30)?2.4:4))),c.Hot(1.2).Add());
    Game.Strands(x,y0,y1,w,c,dir);
  }
  static Icon(k,x,y,c){
    if((k>=14)){
      Game.ExoticIcon(k,x,y,c);
    }else{
      if((k>8)){
        Game.UniqueIcon(k,x,y,c);
      }else{
        if((k===8)){
          R.Poly(x,y,15,5,((-1.571)+(R.Time*1.5)),0,c);
          R.Poly(x,y,7,5,((-0.942)+(R.Time*1.5)),0,Game.Ink);
        }else{
          if((k===0)){
            for(let i=0;(i<2);i++){
              let o=((y-8)+Math.imul(i,10));
              R.Line$1((x-9),(o+7),x,(o-2),3.4,c);
              R.Line$1(x,(o-2),(x+9),(o+7),3.4,c);
            }
          }else{
            if((k===1)){
              for(let i=(-1);(i<=1);i++){
                R.Line$1((x+Math.imul(i,3)),(y+10),(x+Math.imul(i,10)),(y-10),3.4,c);
              }
            }else{
              if((k===2)){
                R.Rect((x-4),(y-14),8,28,c);
              }else{
                if((k===3)){
                  R.Ring(x,y,15,2.6,c);
                  R.Arc(x,y,10.5,2.4,3.4,1.1,c);
                  R.Tri(x,(y-6),c,(x-6),(y+7),c,(x+6),(y+7),c);
                }else{
                  if((k===5)){
                    R.Poly(x,(y+3),15,3,(-1.571),3.2,c);
                    R.Line$1(x,(y-2),x,(y+8),3,c);
                  }else{
                    if((k===7)){
                      R.Rect((x-4),(y-12),8,24,c);
                      R.Rect((x-12),(y-4),24,8,c);
                    }else{
                      if((k===6)){
                        R.Line$1((x-10),(y+9),(x+4),(y+7),3.4,c);
                        R.Line$1((x+4),(y+7),(x+7),(y-2),3.4,c);
                        R.Poly((x+5),(y-8),8,3,(-1.8),0,c);
                      }else{
                        for(let $i112=0,$a112=new Int32Array([(-1),1]);$i112<$a112.length;$i112++){
                          let s=$a112[$i112];
                          R.Tri(((x+Math.imul(s,7))-4),(y-5),c,((x+Math.imul(s,7))+4),(y-5),c,(x+Math.imul(s,7)),(y-14),c);
                          R.Rect(((x+Math.imul(s,7))-4),(y-4),8,12,c);
                          R.Rect(((x+Math.imul(s,7))-1.5),(y+9),3,5,c);
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  CardX(i){
    return (450+(((i-(((this.offer.length-1|0))/2)))*284));
  }
  CardAt(x,y){
    if((((this.offer!==null)&&(y>420))&&(y<792))){
      for(let i=0;(i<this.offer.length);i++){
        if((Math.abs((x-this.CardX(i)))<131)){
          return i;
        }
      }
    }
    return (-1);
  }
  DrawOffer(sel,t){
    R.Text("CHOOSE A WEAPON",450,268,68,Game.Cream,0);
    R.Text(((this.tokens>1)?((this.tokens)+" picks to spend"):((this.clearT>0)?("Your reward for clearing wave "+((((this.stage<0)?this.wave:(this.leg+1|0))))):((this.stage<0)?"You keep it for the whole game":"You keep it until the end of this mission"))),450,350,25,Game.DropCol[8],0);
    let n=this.Aboard;
    R.Text(((n<this.Room)?($s(($s(("Weapons aboard: "+(n)))+" of "))+(this.Room)):($s(("Your "+(this.Room)))+" weapon slots are full, so picks upgrade what you have")),450,872,22,Col.Hex(11121340),0);
    for(let i=0;(i<this.offer.length);i++){
      let k=this.offer[i],have=((k===1)?this.gun:(((k===3)||(k===7))?0:this.lv[k])),top=((k===1)?5:3);
      let on=(i===sel);
      let c=Game.DropCol[k];
      let x=this.CardX(i),y=((420+(40*((1-Game.Clamp((((t-(i*0.06)))*5),0,1)))))-((on?10:0))),l=(x-131);
      if(on){
        R.Rect((l-5),(y-5),272,382,c);
      }
      R.Rect(l,y,262,372,Col.Hex((on?1910320:988186)));
      R.Rect(l,y,262,6,c);
      R.Zoom(x,(y+102),2.3);
      R.Pic$1(12,0,x,(y+102),27,27,0,c);
      Game.Icon(k,x,(y+102),c);
      R.Zoom(0,0,1);
      R.Text(Game.DropName[k],x,(y+186),25,Game.Cream,0);
      let info=$split(Game.DropInfo[k],new Uint16Array([124]),false);
      R.Text(info[0],x,(y+226),20,Col.Hex(11121340),0);
      R.Text(info[1],x,(y+250),20,Col.Hex(11121340),0);
      if(((k!==3)&&(k!==7))){
        let pw=(170/top);
        for(let j=0;(j<top);j++){
          R.Rect((((x-85)+(j*pw))+2),(y+294),(pw-4),9,((j<have)?c:((j===have)?Game.Cream:Col.Hex(3160645))));
        }
        R.Text(((have===0)?"NEW":("LEVEL "+(((have+1|0))))),x,(y+310),17,((have===0)?Game.DropCol[8]:Game.Cream),0);
      }
      R.Text(String(((i+1|0))),x,(y+338),22,(on?c:Col.Hex(8161428)),0);
    }
    R.Text("Press 1, 2 or 3, click a card, or use left and right then Enter",450,836,22,Game.Cream,0);
  }
  HpBar(x,y,w,h){
    let k=Game.Clamp((this.hp/this.MaxHp),0,1),s=Game.Clamp((this.hpShow/this.MaxHp),0,1);
    let c=((k>0.5)?Game.Mint:((k>0.25)?Game.Amber:Game.Danger.Hot((1+(0.5*Game.Sin((this.time*14)))))));
    R.Rect((x-2),(y-2),(w+4),(h+4),Game.Ink.A(0.8));
    R.Rect(x,y,w,h,Col.Hex(1712425));
    if((s>k)){
      R.Rect((x+(w*k)),y,(w*((s-k))),h,Game.Cream);
    }
    R.Rect(x,y,(w*Math.min(k,s)),h,c);
    R.Rect(x,y,(w*Math.min(k,s)),(h*0.35),Game.White.A(0.28));
  }
  Hud(best){
    let dim=Col.Hex(10003375);
    let sc=$fmt((Math.trunc(this.score)),"N0");
    R.Text(sc,22,14,40,Game.Cream,(-1));
    R.Text(((this.stage>=0)?Game.Missions[this.stage].name:("Best "+$s($fmt((Math.trunc(Math.max(best,this.score))),"N0")))),24,63,17,dim,(-1));
    if((this.Mult>1)){
      let x=(R.Width(sc,40)+40);
      R.Text(("x"+(this.Mult)),x,20,32,Game.Mint,(-1));
      R.Rect(x,56,(52*Game.Clamp((this.comboT/2.2),0,1)),4,Game.Mint);
    }
    R.Text((this.boss?"MOTHERSHIP":((this.stage<0)?("WAVE "+(this.wave)):($s(($s(("WAVE "+(((this.leg+1|0)))))+" OF "))+(this.legs)))),490,20,26,Game.Cream,0);
    if(this.boss){
      R.Rect(340,58,300,9,Col.Hex(2824728));
      R.Rect(340,58,(300*Math.max(0,(this.bhp/this.bmax))),9,Game.BossCol);
    }
    for(let i=0;(i<this.lives);i++){
      let x=(858-Math.imul(i,42));
      R.Pic$1(Fleet.Pic(this.ship),3,x,28,20,20,0,Game.White.Hot(1.15));
    }
    this.ChargeHud();
    this.PowerHud();
    this.HpBar(66,1160,270,18);
    R.Text("HP",24,1155,25,Game.Cream,(-1));
    R.Text(String(((Math.ceil(this.hp)|0))),350,1156,23,Game.Cream,(-1));
    if(((this.Alive&&(this.enterT<=0))&&(this.hp<this.MaxHp))){
      this.HpBar((this.px-40),Math.min(1188,(this.py+72)),80,6);
    }
    let own=0;
    for(let $i113=0,$a113=Game.Upgrades;$i113<$a113.length;$i113++){
      let k=$a113[$i113];
      if(((k!==3)&&((((k===1)?this.gun:this.lv[k]))>0))){
        own++;
      }
    }
    let ty=116,zs=Math.min(1,(17/Math.max(1,own)));
    for(let $i114=0,$a114=Game.Upgrades;$i114<$a114.length;$i114++){
      let k=$a114[$i114];
      if((k===3)){
        continue;
      }
      let l=((k===1)?this.gun:this.lv[k]),top=((k===1)?5:3);
      if((l<=0)){
        continue;
      }
      R.Zoom(20,ty,zs);
      R.Disc(42,ty,19,Game.Ink.A(0.6));
      R.Pic$1(12,0,42,ty,23,23,0,Game.DropCol[k]);
      Game.Icon(k,42,ty,Game.DropCol[k]);
      let ph=(33/top);
      for(let i=0;(i<top);i++){
        R.Rect(70,((ty+17)-(((i+1|0))*ph)),9,(ph-2.5),((i<l)?Game.DropCol[k]:Col.Hex(2699835).A(0.8)));
      }
      (ty+=(48*zs));
    }
    R.Zoom(0,0,1);
    if(((this.banner>0)&&!this.over)){
      let k=Math.min(1,(this.banner*2.5));
      R.Text(this.bannerText,450,610,88,Game.Cream.A(k),0);
      if((this.bannerSub!=="")){
        R.Text(this.bannerSub,450,712,29,Game.Amber.A(k),0);
      }
    }
  }
  Burn(x1,y1,x2,y2,half,dmg,frost){
    for(let i=0;(i<this.aliens.length);i++){
      let a=this.aliens[i];
      if((!this.Onscreen(a)||(Game.SegDist(a.x,a.y,x1,y1,x2,y2)>(half+(((a.type===0)?34:24)))))){
        continue;
      }
      if((frost>0)){
        (a.frost=Math.max(a.frost,frost));
      }
      this.Sparks(a.x,a.y,2,240,Game.TAcc[a.type]);
      this.Nip(a,dmg);
    }
    for(let $i115=0,$a115=this.rocks;$i115<$a115.length;$i115++){
      let r=$a115[$i115];
      if((!r.dead&&(Game.SegDist(r.x,r.y,x1,y1,x2,y2)<(half+r.R)))){
        this.HitRock(r,dmg);
      }
    }
    if((this.ufo&&(Game.SegDist(this.ufoX,122,x1,y1,x2,y2)<(half+40)))){
      this.HitUfo(dmg);
    }
    if(this.boss){
      for(let $i116=0,$a116=new Int32Array([0,(-110),110]);$i116<$a116.length;$i116++){
        let o=$a116[$i116];
        if((Game.SegDist((this.bx+o),this.by,x1,y1,x2,y2)<(half+58))){
          this.HitBoss(this.BossColumn(((this.bx+o)+this.F((-30),30))),(this.by+90),dmg);
          break;
        }
      }
    }
  }
  HybridLaunch(k,l){
    {
      switch(k){
        case 26:
          this.Add(k,this.px,this.py,1.7);
          this.Snd(19,0.32,0.8,this.px);
          break;
        case 27:
          for(let i=0;(i<(4+Math.imul(3,l)|0));i++){
            (this.Add(k,this.px,0,0.42).t=((-i)*0.11));
          }
          break;
        case 28:
          {
            let q=this.Add(k,this.px,(this.py-50),0.6);
            let n=(5+Math.imul(2,l)|0);
            (q.path=new Float32Array((Math.imul(n,2)+2|0)));
            let a=(this.F(1,1.25)*((Math.imul(this.rnd.Next(2),2)-1|0))),dx=Game.Sin(a),dy=(-Game.Cos(a)),x=q.x,y=q.y;
            (q.path[0]=x);
            (q.path[1]=y);
            for(let i=1;(i<=n);i++){
              let tx=((dx>0)?(((884-x))/dx):(((16-x))/dx)),ty=((dy<0)?(((16-y))/dy):(((1260-y))/dy)),t=Math.min(tx,ty);
              (x+=(dx*t));
              (y+=(dy*t));
              (q.path[Math.imul(i,2)]=x);
              (q.path[(Math.imul(i,2)+1|0)]=y);
              (q.n=i);
              if((y>1240)){
                break;
              }
              if((tx<ty)){
                (dx=(-dx));
              }else{
                (dy=(-dy));
              }
            }
            this.Snd(19,0.24,1.5,this.px);
            break;
          }
        case 29:
          this.Add(k,this.px,this.py,1.45);
          this.Snd(19,0.3,1.15,this.px);
          break;
        case 30:
          this.Add(k,this.px,this.py,(2.4+(0.25*l)));
          this.Snd(19,0.28,0.65,this.px);
          break;
        case 31:
          {
            let q=this.Add(k,this.px,this.py,0.5);
            let hit=[];
            for(let $i117=0,$a117=this.aliens;$i117<$a117.length;$i117++){
              let a=$a117[$i117];
              if(((this.Onscreen(a)&&(a.y<this.py))&&(Math.abs((a.x-this.px))<58))){
                hit.push(a);
              }
            }
            let direct=hit.length;
            for(let i=0;(i<Math.max(1,direct));i++){
              let x=((i<direct)?hit[i].x:this.px),y=((i<direct)?hit[i].y:(this.py-260));
              for(let j=0;(j<(1+l|0));j++){
                let b=this.Nearest(x,y,360,((z)=>{
                  return (this.Onscreen(z)&&!hit.includes(z));
                }));
                if((b===null)){
                  break;
                }
                hit.push(b);
                this.arcs.push(Object.assign(new Arc(),{p:new Float32Array([x,y,b.x,b.y]),seed:this.rnd.Next(1000)}));
              }
            }
            for(let i=0;(i<hit.length);i++){
              this.Sparks(hit[i].x,hit[i].y,7,320,Game.Volt);
              this.HitAlien(hit[i],((i<direct)?(3+(2.2*l)):(2+(1.5*l))),0,(-400));
            }
            if((this.boss&&(Math.abs((this.bx-this.px))<210))){
              this.HitBoss(this.BossColumn(Game.Clamp(this.px,(this.bx-165),(this.bx+165))),(this.by+90),(6+Math.imul(4,l)|0));
              for(let j=0;(j<(1+l|0));j++){
                this.arcs.push(Object.assign(new Arc(),{p:new Float32Array([q.x,(this.by+60),(this.bx+this.F((-190),190)),(this.by+this.F((-40),90))]),seed:this.rnd.Next(1000)}));
              }
            }
            this.Snd(19,0.36,1.3,this.px);
            this.Snd(17,0.36,0.55,this.px);
            this.Shake(0.3);
            break;
          }
        case 32:
          this.Add(k,this.px,this.py,1.6);
          this.Snd(19,0.32,0.95,this.px);
          break;
        case 33:
          for(let i=0;(i<(2+l|0));i++){
            let q=this.Add(k,this.px,(this.py-60),1.35);
            (q.n=i);
          }
          this.Snd(19,0.28,1.25,this.px);
          break;
        case 34:
          this.Add(k,this.px,(this.py-80),3.4);
          this.Snd(16,0.22,1.5,this.px);
          break;
        case 35:
          {
            let q=this.Add(k,this.px,(this.py-50),3);
            let a=this.AnyAlien();
            (q.vx=Game.Clamp(((a!==null)?a.x:(this.boss?this.bx:this.px)),200,700));
            (q.vy=Game.Clamp(((a!==null)?(a.y+60):480),260,560));
            (q.ang=this.F(0,6));
            this.Snd(4,0.22,1.6,this.px);
            break;
          }
      }
    }
  }
  static HelixWide(up){
    return Math.min(104,(12+(up*0.16)));
  }
  ScissorAt(q,i){
    return ((i===2)?0:((((Math.imul(i,2)-1|0))*0.88)*Game.Cos((q.t*3.9))));
  }
  HybridStep(q,dt,l,bite){
    let worn=(((((q.kind===26)||(q.kind===29))||(q.kind===30))||(q.kind===32))||(q.kind===33));
    if(worn){
      if(!this.Alive){
        (q.dead=true);
        return;
      }
      (q.x=this.px);
      (q.y=this.py);
    }
    if((bite&&worn)){
      this.Snd(18,0.07,((q.kind===29)?1.35:((q.kind===30)?0.75:((q.kind===33)?1.2:1))),this.px);
    }
    {
      switch(q.kind){
        case 26:
          if(!bite){
            break;
          }
          (q.bite=0.09);
          for(let i=0;(i<(((l>=3)?3:2)));i++){
            let a=this.ScissorAt(q,i);
            this.Burn(this.px,(this.py-50),(this.px+(Game.Sin(a)*1500)),((this.py-50)-(Game.Cos(a)*1500)),9,(0.5+(0.34*l)),0);
          }
          break;
        case 27:
          if(((q.t<0)||(q.stage===1))){
            break;
          }
          (q.stage=1);
          {
            let a=this.AnyAlien();
            (q.x=((a!==null)?a.x:(this.boss?(this.bx+this.F((-150),150)):this.F(80,820))));
            (q.y=((a!==null)?a.y:(this.boss?this.by:this.F(300,800))));
          }
          this.Burn(q.x,(-90),q.x,q.y,10,(2.4+(1.5*l)),0);
          this.Blow(q.x,q.y,0.5,Game.DropCol[27]);
          this.Snd(17,0.2,this.F(0.7,1.1),q.x);
          this.Shake(0.12);
          break;
        case 28:
          if(!bite){
            break;
          }
          (q.bite=0.1);
          for(let i=0;(i<q.n);i++){
            this.Burn(q.path[Math.imul(i,2)],q.path[(Math.imul(i,2)+1|0)],q.path[(Math.imul(i,2)+2|0)],q.path[(Math.imul(i,2)+3|0)],8,(0.75+(0.5*l)),0);
          }
          break;
        case 29:
          if(!bite){
            break;
          }
          (q.bite=0.1);
          for(let i=0;(i<this.aliens.length);i++){
            let a=this.aliens[i];
            if(((!this.Onscreen(a)||(a.y>(this.py-30)))||(Math.abs((a.x-this.px))>(Game.HelixWide((this.py-a.y))+24)))){
              continue;
            }
            this.Sparks(a.x,a.y,2,240,Game.DropCol[29]);
            this.Nip(a,(0.55+(0.38*l)));
          }
          for(let $i118=0,$a118=this.rocks;$i118<$a118.length;$i118++){
            let r=$a118[$i118];
            if(((r.y<this.py)&&(Math.abs((r.x-this.px))<(Game.HelixWide((this.py-r.y))+r.R)))){
              this.HitRock(r,1);
            }
          }
          if((this.ufo&&(Math.abs((this.ufoX-this.px))<130))){
            this.HitUfo(1);
          }
          if((this.boss&&(Math.abs((this.bx-this.px))<240))){
            this.HitBoss(this.BossColumn(Game.Clamp((this.px+this.F((-80),80)),(this.bx-165),(this.bx+165))),(this.by+90),(0.7+(0.5*l)));
          }
          break;
        case 30:
          {
            (q.ang+=(dt*4.4));
            if(!bite){
              break;
            }
            (q.bite=0.08);
            let n=(4+l|0);
            let r=(235+Math.imul(40,l)|0);
            for(let i=0;(i<n);i++){
              let a=(q.ang+((i*6.2832)/n)),c=Game.Cos(a),s=Game.Sin(a);
              this.Burn((this.px+(c*66)),(this.py+(s*66)),(this.px+(c*r)),(this.py+(s*r)),9,(0.75+(0.48*l)),0);
              for(let $i119=0,$a119=this.bombs;$i119<$a119.length;$i119++){
                let b=$a119[$i119];
                if((!b.dead&&(Game.SegDist(b.x,b.y,(this.px+(c*60)),(this.py+(s*60)),(this.px+(c*r)),(this.py+(s*r)))<17))){
                  (b.dead=true);
                  this.Sparks(b.x,b.y,5,200,Game.DropCol[30]);
                }
              }
            }
            break;
          }
        case 32:
          {
            let ix=((this.px-58)+(Game.Sin((q.t*7))*20)),fx=((this.px+58)-(Game.Sin((q.t*7))*20));
            if((this.rnd.NextDouble()<(dt*60))){
              this.Sprk((fx+this.F((-10),10)),this.F(0,(this.py-60)),this.F((-90),90),this.F((-60),60),this.F(0.25,0.5),this.F(3,6),Game.Blaze);
            }
            if(!bite){
              break;
            }
            (q.bite=0.1);
            this.Burn(ix,(this.py-40),ix,(-90),13,(0.26+(0.16*l)),0.75);
            this.Burn(fx,(this.py-40),fx,(-90),13,(0.85+(0.55*l)),0);
            break;
          }
        case 33:
          {
            if((((q.target===null)||q.target.dead)||!this.Onscreen(q.target))){
              (q.target=this.Nearest(this.px,this.py,1100,((z)=>{
                return (this.Onscreen(z)&&!this.toys.some(((o)=>{
                  return ((((o!==q)&&!o.dead)&&(o.kind===33))&&(o.target===z));
                })));
              })));
            }
            let gx=((q.target!==null)?q.target.x:(this.boss?(this.bx+(((q.n-1.5))*70)):(this.px+(((q.n-1.5))*150)))),gy=((q.target!==null)?q.target.y:(this.boss?(this.by+40):(this.py-420))),go=Math.min(1,(dt*13));
            if((q.t<0.03)){
              (q.vx=this.px);
              (q.vy=(this.py-80));
            }
            (q.vx+=(((gx-q.vx))*go));
            (q.vy+=(((gy-q.vy))*go));
            if((!bite||(q.t<0.15))){
              break;
            }
            (q.bite=0.1);
            if(((q.target!==null)&&(Game.Len((q.vx-gx),(q.vy-gy))<60))){
              this.Sparks(q.vx,q.vy,3,260,Game.DropCol[33]);
              this.Nip(q.target,(0.85+(0.55*l)));
            }else{
              if(((q.target===null)&&this.boss)){
                this.HitBoss(this.BossColumn(Game.Clamp(q.vx,(this.bx-165),(this.bx+165))),(this.by+90),(0.6+(0.4*l)));
              }
            }
            break;
          }
        case 34:
          {
            (q.r=((((62+Math.imul(10,l)|0))*Game.Clamp((q.t*4),0,1))*Game.Clamp((((q.life-q.t))*4),0,1)));
            let near=this.Nearest(q.x,q.y,520,((z)=>{
              return (z.y<(q.y+60));
            }));
            let gx=((near!==null)?near.x:(this.boss?this.bx:q.x));
            (q.x+=(Game.Clamp((((gx-q.x))*2.5),(-240),240)*dt));
            (q.y-=((((q.y>360)?330:50))*dt));
            for(let $i120=0,$a120=this.aliens;$i120<$a120.length;$i120++){
              let z=$a120[$i120];
              let dx=(q.x-z.x),dy=(q.y-z.y),d=(Game.Len(dx,dy)+0.1);
              if((((z.dead||!z.ready)||(d>270))||(d<26))){
                continue;
              }
              let k=(((330*((1-(d/270))))*dt)*(((z.type===0)?0.5:1)));
              (z.pullX+=(((dx/d)*k)-(((dy/d)*k)*0.8)));
              (z.pullY+=(((dy/d)*k)+(((dx/d)*k)*0.8)));
            }
            if((this.rnd.NextDouble()<(dt*50))){
              let a=this.F(0,6.283);
              this.Sprk((q.x+(Game.Cos(a)*q.r)),(q.y+(Game.Sin(a)*q.r)),((-Game.Sin(a))*420),(Game.Cos(a)*420),0.3,4,Game.DropCol[34]);
            }
            if(!bite){
              break;
            }
            (q.bite=0.1);
            for(let i=0;(i<this.aliens.length);i++){
              let a=this.aliens[i];
              if((!a.dead&&(Game.Len((a.x-q.x),(a.y-q.y))<(q.r+24)))){
                this.Sparks(a.x,a.y,4,320,Game.DropCol[34]);
                this.Nip(a,(0.9+(0.6*l)));
              }
            }
            for(let $i121=0,$a121=this.rocks;$i121<$a121.length;$i121++){
              let r=$a121[$i121];
              if((Game.Len((r.x-q.x),(r.y-q.y))<(q.r+r.R))){
                this.HitRock(r,3);
              }
            }
            if((this.ufo&&(Game.Len((this.ufoX-q.x),(122-q.y))<(q.r+40)))){
              this.HitUfo(2);
            }
            if(((this.boss&&(Math.abs((q.x-this.bx))<(180+q.r)))&&(Math.abs((q.y-this.by))<(80+q.r)))){
              this.HitBoss(this.BossColumn(Game.Clamp((q.x+this.F((-40),40)),(this.bx-165),(this.bx+165))),(this.by+90),(0.9+(0.6*l)));
            }
            break;
          }
        case 35:
          {
            if((q.stage===0)){
              let d=(Game.Len((q.vx-q.x),(q.vy-q.y))+0.1),s=(900*dt);
              this.Sprk(q.x,q.y,this.F((-60),60),this.F(40,160),0.4,4,Game.Hue((q.t*2)));
              if((d>(s+4))){
                (q.x+=((((q.vx-q.x))/d)*s));
                (q.y+=((((q.vy-q.y))/d)*s));
                break;
              }
              (q.stage=1);
              (q.t=0);
              (q.life=1.7);
              this.Snd(19,0.4,0.7,q.x);
              this.Shake(0.35);
              this.Blow(q.x,q.y,0.7,Game.White);
            }
            (q.ang+=(dt*1.25));
            if(!bite){
              break;
            }
            (q.bite=0.1);
            this.Snd(18,0.07,1.6,q.x);
            let n=(6+Math.imul(2,l)|0);
            for(let i=0;(i<n);i++){
              let a=(q.ang+((i*6.2832)/n));
              this.Burn((q.x+(Game.Cos(a)*20)),(q.y+(Game.Sin(a)*20)),(q.x+(Game.Cos(a)*1500)),(q.y+(Game.Sin(a)*1500)),6,(0.52+(0.34*l)),0);
            }
            break;
          }
      }
    }
  }
  static Bend(x,y,w,c,bright){
    if((Game.bandN>=200)){
      return;
    }
    (Game.bandP[Math.imul(Game.bandN,2)]=x);
    (Game.bandP[(Math.imul(Game.bandN,2)+1|0)]=y);
    (Game.bandW[Game.bandN]=w);
    (Game.bandC[Game.bandN]=c.Hot(bright));
    (Game.bandHot[Game.bandN++]=Game.White.Hot(bright));
  }
  static EndBend(){
    R.Band(Game.bandP,Game.bandN,Game.bandW,13,Game.bandC,0.42);
    R.Band(Game.bandP,Game.bandN,Game.bandW,5.3,Game.bandC,1.25);
    R.Band(Game.bandP,Game.bandN,Game.bandW,2.4,Game.bandHot,1.4);
    (Game.bandN=0);
  }
  HybridLight(q){
    let c=Game.DropCol[q.kind];
    if((((q.kind===31)||(q.kind===29))||(q.kind===32))){
      for(let y=60;(y<this.py);(y+=170)){
        if((q.kind===32)){
          Voxels.AddLight((this.px-70),y,190,Game.Ice.Hot(0.9));
          Voxels.AddLight((this.px+70),y,190,Game.Blaze.Hot(0.9));
        }else{
          Voxels.AddLight(q.x,y,230,c);
        }
      }
    }else{
      if((q.kind===28)){
        for(let i=1;(i<=q.n);i++){
          Voxels.AddLight(q.path[Math.imul(i,2)],q.path[(Math.imul(i,2)+1|0)],200,c);
        }
      }else{
        if((q.kind===33)){
          Voxels.AddLight(q.vx,q.vy,150,c);
        }else{
          Voxels.AddLight(q.x,q.y,((q.kind===27)?170:300),c.Hot(1.1));
        }
      }
    }
  }
  DrawHybrid(q){
    let c=Game.DropCol[q.kind];
    let left=(q.life-q.t),k=(Game.Clamp((q.t*9),0,1)*Game.Clamp((left*7),0,1)),hum=(1+(0.14*Game.Sin(((this.time*66)+q.n))));
    let l=this.lv[q.kind];
    {
      switch(q.kind){
        case 26:
          for(let i=0;(i<(((l>=3)?3:2)));i++){
            let a=this.ScissorAt(q,i);
            Game.Streak(this.px,(this.py-50),(this.px+(Game.Sin(a)*1500)),((this.py-50)-(Game.Cos(a)*1500)),((((6.5+l))*k)*hum),((i===1)?Col.Mix(c,Col.Hex(16752736),0.5):c));
          }
          R.Glow(this.px,(this.py-52),(74*k),c.Hot(1.2).Add());
          R.Glow(this.px,(this.py-52),(30*k),Game.White.Hot(1.5).Add());
          break;
        case 27:
          {
            if((q.stage===0)){
              break;
            }
            let u=(1-(q.t/q.life)),w=(1+((8*u)*u));
            Game.Streak(q.x,(-90),q.x,q.y,w,c);
            R.Glow(q.x,q.y,(80*u),c.Hot((1.3*u)).Add());
            R.Ring(q.x,q.y,(20+(90*((1-u)))),(4*u),c.Hot((1.4*u)).Add());
            break;
          }
        case 28:
          {
            let shown=(Game.Clamp((q.t*9),0,1)*q.n);
            for(let i=0;((i<q.n)&&(i<shown));i++){
              let f=Game.Clamp((shown-i),0,1),x=q.path[Math.imul(i,2)],y=q.path[(Math.imul(i,2)+1|0)];
              Game.Streak(x,y,(x+(((q.path[(Math.imul(i,2)+2|0)]-x))*f)),(y+(((q.path[(Math.imul(i,2)+3|0)]-y))*f)),((((4.6+(0.8*l)))*Game.Clamp((left*5),0,1))*hum),c);
              if((i>0)){
                R.Glow(x,y,62,c.Hot((1.1*k)).Add());
                R.Ring(x,y,(16+(60*q.t)),3,c.Hot(k).Add());
              }
            }
            break;
          }
        case 29:
          {
            R.Lane(this.px,(this.py-50),this.px,(-80),60,c.Hot((0.2*k)).Add(),c.Hot((0.2*k)).Add());
            for(let s=0;(s<3);s++){
              let h=((s===0)?c:((s===1)?Col.Hex(8042751):Col.Hex(16765562)));
              for(let y=(this.py-48);(y>(-80));(y-=12)){
                let up=(this.py-y),an=(((up*0.0165)-(q.t*13))+(s*2.0944)),x=(this.px+((Game.Sin(an)*Game.HelixWide(up))*k)),front=(0.55+(0.45*Game.Cos(an)));
                Game.Bend(x,y,(((3.2+(2.6*front)))*k),h,(0.55+(0.6*front)));
              }
              Game.EndBend();
            }
            R.Glow(this.px,(this.py-50),(60*k),c.Hot(1.2).Add());
            R.Glow(this.px,(this.py-50),(24*k),Game.White.Hot(1.5).Add());
            break;
          }
        case 30:
          {
            let n=(4+l|0);
            let r=(((235+Math.imul(40,l)|0))*k);
            R.Ring(this.px,this.py,64,(4*k),c.Hot((1.1*k)).Add());
            for(let i=0;(i<n);i++){
              let a=(q.ang+((i*6.2832)/n));
              Game.Streak((this.px+(Game.Cos(a)*64)),(this.py+(Game.Sin(a)*64)),(this.px+(Game.Cos(a)*r)),(this.py+(Game.Sin(a)*r)),((5.2*k)*hum),c);
              for(let j=1;(j<5);j++){
                let b=(a-(j*0.055)),w=(1-(j*0.2));
                R.Line$0((this.px+(Game.Cos(b)*80)),(this.py+(Game.Sin(b)*80)),(this.px+((Game.Cos(b)*r)*0.98)),(this.py+((Game.Sin(b)*r)*0.98)),13,c.Hot(((0.1*w)*k)).Add(),c.Hot(((0.45*w)*k)).Add());
              }
            }
            break;
          }
        case 31:
          {
            let u=Game.Clamp((left*2.4),0,1);
            Game.Ray(q.x,(-80),(this.py-46),(((((13+Math.imul(3,l)|0))*u)*hum)+0.5),c);
            break;
          }
        case 32:
          {
            let ix=((this.px-58)+(Game.Sin((q.t*7))*20)),fx=((this.px+58)-(Game.Sin((q.t*7))*20)),w=(((((9+Math.imul(2,l)|0))*k)*hum)+0.5);
            Game.Ray(ix,(-80),(this.py-34),w,Game.Ice);
            Game.Ray(fx,(-80),(this.py-34),w,Game.Blaze);
            for(let i=0;(i<9);i++){
              let y=(((Math.imul(i,131)+(this.time*260)))%((this.py-60))),a=((this.time*3)+i);
              for(let j=0;(j<3);j++){
                R.Line$1((ix-(Game.Cos((a+(j*1.047)))*13)),(y-(Game.Sin((a+(j*1.047)))*13)),(ix+(Game.Cos((a+(j*1.047)))*13)),(y+(Game.Sin((a+(j*1.047)))*13)),2.2,Game.White.Hot((1.1*k)).Add());
              }
              let fy=((((Math.imul(i,117)+1000|0)-((this.time*420)%1000)))%((this.py-60)));
              R.Pic$1(28,(i%6),(fx+(Game.Sin(Math.imul(i,9))*14)),fy,30,36,(i+this.time),Game.Blaze.Hot((0.75*k)).Add());
            }
            break;
          }
        case 33:
          {
            let side=(((q.n%2)===0)?(-1):1),cx=((this.px+(side*((150+Math.imul(q.n,34)|0))))+(Game.Sin(((this.time*6)+q.n))*24)),cy=((((this.py+q.vy))/2)+60);
            for(let i=0;(i<=34);i++){
              let u=(i/34),v=(1-u),x=((((v*v)*this.px)+(((2*u)*v)*cx))+((u*u)*q.vx)),y=((((v*v)*((this.py-46)))+(((2*u)*v)*cy))+((u*u)*q.vy));
              (x+=((((Game.Sin(((u*14)-(this.time*22)))*6)*u)*v)*4));
              Game.Bend(x,y,((((5.6-(2*u)))*k)*hum),Col.Mix(c,Col.Hex(8055039),u),1);
            }
            Game.EndBend();
            R.Glow(q.vx,q.vy,(58*k),c.Hot(1.1).Add());
            let an=(Math.atan2((q.vy-cy),(q.vx-cx))+1.571);
            R.Pic$1(16,0,q.vx,q.vy,(21*k),(25*k),an,new Col().$c0(1.3,1.4,1.3,1));
            break;
          }
        case 34:
          {
            let r=q.r;
            if((r<2)){
              break;
            }
            R.Wave(q.x,q.y,(r*1.5),9);
            R.Pic$1(20,0,q.x,q.y,(r*2.1),(r*2.1),((-this.time)*5),Game.White.Hot(0.75));
            for(let i=0;(i<18);i++){
              let a=((this.time*17)+(i*0.3491));
              R.Tri((q.x+((Game.Cos(a)*r)*0.84)),(q.y+((Game.Sin(a)*r)*0.84)),Col.Hex(5922406).Hot(1.1),(q.x+((Game.Cos((a+0.3))*r)*0.84)),(q.y+((Game.Sin((a+0.3))*r)*0.84)),Col.Hex(10133672).Hot(1.1),(q.x+((Game.Cos((a+0.34))*r)*1.14)),(q.y+((Game.Sin((a+0.34))*r)*1.14)),c.Hot(1.7));
            }
            R.Ring(q.x,q.y,(r*0.86),(r*0.13),Col.Hex(3817030).Hot(1.1));
            R.Ring(q.x,q.y,(r*0.78),3,c.Hot(1.6));
            R.Pic$1(19,0,q.x,q.y,(r*0.8),(r*0.8),(this.time*24),new Col().$c0(3,0.6,0.2,1));
            R.Disc(q.x,q.y,(r*0.2),Game.Ink);
            R.Ring(q.x,q.y,(r*0.22),3,Game.White.Hot(1.3));
            break;
          }
        case 35:
          {
            let s=(17+(3*Game.Sin((this.time*18))));
            if((q.stage===1)){
              let n=(6+Math.imul(2,l)|0);
              for(let i=0;(i<n);i++){
                let a=(q.ang+((i*6.2832)/n));
                Game.Streak(q.x,q.y,(q.x+(Game.Cos(a)*1500)),(q.y+(Game.Sin(a)*1500)),(((3.8*k)*hum)+0.3),Game.Hue(((i/n)+(this.time*0.15))));
              }
              R.Glow(q.x,q.y,(130*k),Game.White.Hot(0.8).Add());
              (s*=1.5);
            }
            R.Glow(q.x,q.y,60,Game.Hue(this.time).Hot(0.8).Add());
            R.Poly(q.x,q.y,s,6,(this.time*3),0,Col.Hex(14477044).Hot(1.2));
            R.Poly(q.x,q.y,(s*1.5),6,((-this.time)*2),2.5,Game.White.Hot(1.4));
            break;
          }
      }
    }
  }
  HybridShowing(q){
    return ((q.kind===27)?((q.stage===1)&&(q.t>0.04)):((q.kind===28)?(q.t>0.2):((q.kind===31)?(q.t>0.07):((q.kind===35)?((q.stage===1)&&(q.t>0.35)):(q.t>0.55)))));
  }
  static HybridIcon(k,x,y,c){
    {
      switch(k){
        case 26:
          for(let $i122=0,$a122=new Int32Array([(-1),1]);$i122<$a122.length;$i122++){
            let s=$a122[$i122];
            R.Line$1(x,(y+13),(x+Math.imul(s,13)),(y-13),3.6,c);
            R.Line$1(x,(y+13),(x+Math.imul(s,5)),(y-14),1.8,c);
          }
          R.Disc(x,(y+12),4,c);
          break;
        case 27:
          for(let i=(-1);(i<=1);i++){
            R.Line$1((x+Math.imul(i,9)),(y-15),(x+Math.imul(i,9)),((y+5)+Math.imul(Math.imul(i,i),4)),3.2,c);
            R.Disc((x+Math.imul(i,9)),((y+8)+Math.imul(Math.imul(i,i),4)),4,c);
          }
          break;
        case 28:
          R.Line$1((x-3),(y+15),(x+12),(y+6),3.2,c);
          R.Line$1((x+12),(y+6),(x-12),(y-4),3.2,c);
          R.Line$1((x-12),(y-4),(x+9),(y-15),3.2,c);
          R.Rect((x-16),(y-14),2.5,28,c);
          R.Rect((x+14),(y-14),2.5,28,c);
          break;
        case 29:
          for(let s=(-1);(s<=1);(s+=2)){
            for(let i=0;(i<12);i++){
              let a=(i/12),b=(((i+1|0))/12);
              R.Line$1((x+((s*Game.Sin((a*9.4)))*9)),((y+15)-(a*30)),(x+((s*Game.Sin((b*9.4)))*9)),((y+15)-(b*30)),3,c);
            }
          }
          break;
        case 30:
          for(let i=0;(i<6);i++){
            let a=((i*1.0472)+(R.Time*2));
            R.Line$1((x+(Game.Cos(a)*5)),(y+(Game.Sin(a)*5)),(x+(Game.Cos(a)*16)),(y+(Game.Sin(a)*16)),3.2,c);
          }
          R.Ring(x,y,5,2.4,c);
          break;
        case 31:
          R.Rect((x-10),(y-15),5,30,c);
          R.Line$1((x-4),(y-4),(x+5),(y-12),2.8,c);
          R.Line$1((x+5),(y-12),(x+4),(y-3),2.8,c);
          R.Line$1((x+4),(y-3),(x+14),(y-9),2.8,c);
          R.Line$1((x-4),(y+8),(x+5),(y+2),2.8,c);
          R.Line$1((x+5),(y+2),(x+5),(y+10),2.8,c);
          R.Line$1((x+5),(y+10),(x+14),(y+5),2.8,c);
          break;
        case 32:
          for(let i=0;(i<3);i++){
            let a=(i*1.0472);
            R.Line$1(((x-8)-(Game.Cos(a)*7)),(y-(Game.Sin(a)*7)),((x-8)+(Game.Cos(a)*7)),(y+(Game.Sin(a)*7)),2.4,Game.Ice);
          }
          R.Tri((x+9),(y-14),Game.Blaze,(x+2),(y+6),Game.Blaze,(x+16),(y+6),Game.Blaze);
          R.Disc((x+9),(y+5),7,Game.Blaze);
          break;
        case 33:
          for(let s=(-1);(s<=1);s++){
            let ox=x,oy=(y+15);
            for(let i=1;(i<=6);i++){
              let u=(i/6),nx=(x+(s*((13*Game.Sin((u*1.9)))))),ny=((y+15)-(u*24));
              R.Line$1(ox,oy,nx,ny,3,c);
              (ox=nx);
              (oy=ny);
            }
            R.Disc(ox,(oy-2),4.4,c);
          }
          break;
        case 34:
          R.Ring(x,y,10,4,c);
          for(let i=0;(i<9);i++){
            let a=((i*0.6981)+(R.Time*4));
            R.Tri((x+(Game.Cos(a)*9)),(y+(Game.Sin(a)*9)),c,(x+(Game.Cos((a+0.5))*9)),(y+(Game.Sin((a+0.5))*9)),c,(x+(Game.Cos((a+0.55))*17)),(y+(Game.Sin((a+0.55))*17)),c);
          }
          R.Disc(x,y,3,c);
          break;
        default:
          for(let i=0;(i<8);i++){
            let a=((i*0.7854)+R.Time);
            R.Line$1((x+(Game.Cos(a)*7)),(y+(Game.Sin(a)*7)),(x+(Game.Cos(a)*17)),(y+(Game.Sin(a)*17)),2.8,Game.Hue((i/8)));
          }
          R.Poly(x,y,6,6,R.Time,0,c);
          break;
      }
    }
  }
  get MegaFire(){
    return (1.7*((1+(0.5*this.skill[4]))));
  }
  get MegaCol(){
    return Col.Mix(Fleet.Trail[this.ship],Fleet.Bolt[this.ship],0.35);
  }
  get MegaOn(){
    return ((this.megaT>0)&&(this.megaT<this.MegaFire));
  }
  get PrismForks(){
    return (this.PrismOn?this.forks.length:0);
  }
  get SeekerCount(){
    return this.seekers.length;
  }
  get PrismOn(){
    return ((((this.lv[5]>0)&&(this.megaT<=0))&&this.fire)&&this.Alive);
  }
  AddCharge(v){
    if(((this.charge>=1)||(this.megaT>0))){
      return;
    }
    (this.charge=Math.min(1,(this.charge+((v*Fleet.Mega[this.ship])*((1+(0.15*this.skill[3])))))));
    if((this.charge>=1)){
      this.Snd(5,0.5,1.5,this.px);
      this.pops.push(Object.assign(new Popup(),{x:Game.Clamp(this.px,140,760),y:(this.py-84),text:"MEGA LASER READY",size:28,col:this.MegaCol.Hot(1.2)}));
    }
  }
  Mega(){
    if((((this.charge<1)||(this.megaT>0))||!this.Alive)){
      return;
    }
    (this.charge=0);
    (this.megaT=(0.45+this.MegaFire));
    (this.megaHit=0);
    (this.megaLit=false);
    this.Snd(20,0.95,(2.0400002/this.MegaFire),this.px);
  }
  MegaStep(dt){
    if((this.megaT<=0)){
      return false;
    }
    (this.megaT-=dt);
    if((this.megaT>this.MegaFire)){
      for(let i=0;(i<2);i++){
        let a=this.F(0,6.283),r=this.F(70,150);
        this.Sprk((this.px+(Game.Cos(a)*r)),((this.py-50)+(Game.Sin(a)*r)),(((-Game.Cos(a))*r)*4.2),(((-Game.Sin(a))*r)*4.2),0.3,4,this.MegaCol);
      }
      return true;
    }
    if(!this.megaLit){
      (this.megaLit=true);
      this.Blow(this.px,(this.py-36),2.2,this.MegaCol);
      (this.aberr=0.7);
      this.Shake(0.8);
    }
    this.Shake(0.42);
    (this.megaHit-=dt);
    this.Sprk((this.px+this.F((-74),74)),(this.py-50),this.F((-420),420),this.F((-420),(-40)),0.4,5,this.MegaCol);
    if((this.megaHit<=0)){
      (this.megaHit=0.08);
      this.Lance(this.px,74,3);
      if((this.boss&&(this.by>0))){
        for(let i=0;(i<2);i++){
          this.HitBoss((((((((this.px+this.F((-74),74))-this.bx))/13)+(Voxels.Boss.w/2)))|0),(this.by+90),4);
        }
      }
      if((this.ufo&&(Math.abs((this.ufoX-this.px))<119))){
        this.HitUfo(3);
      }
    }
    return true;
  }
  PrismStep(dt){
    (this.prismHit-=dt);
    (this.prismMain=null);
    this.forks.length=0;
    (this.prismY=(-80));
    if(!this.fire){
      return;
    }
    for(let $i123=0,$a123=this.aliens;$i123<$a123.length;$i123++){
      let a=$a123[$i123];
      if(((((!a.dead&&(a.y>(-20)))&&(a.y<(this.py-46)))&&(Math.abs((a.x-this.px))<35))&&(((this.prismMain===null)||(a.y>this.prismMain.y))))){
        (this.prismMain=a);
      }
    }
    let hitsBoss=((this.boss&&(this.by>0))&&(Math.abs((this.bx-this.px))<186)),hitsUfo=(this.ufo&&(Math.abs((this.ufoX-this.px))<46));
    if((this.prismMain!==null)){
      (this.prismY=this.prismMain.y);
      for(let k=0;(k<Game.Fork.length);k++){
        let best=null;
        let bd=210;
        for(let $i124=0,$a124=this.aliens;$i124<$a124.length;$i124++){
          let a=$a124[$i124];
          if((((a.dead||(a===this.prismMain))||(a.y<(-20)))||this.forks.includes(a))){
            continue;
          }
          let dx=(a.x-this.prismMain.x),dy=(a.y-this.prismMain.y),d=Math.abs((Math.sqrt(((dx*dx)+(dy*dy)))-240));
          if((d<bd)){
            (bd=d);
            (best=a);
          }
        }
        if((best!==null)){
          this.forks.push(best);
        }
      }
    }else{
      if(hitsBoss){
        (this.prismY=(this.by+50));
      }else{
        if(hitsUfo){
          (this.prismY=128);
        }
      }
    }
    this.Sprk((this.px+this.F((-6),6)),(this.prismY+18),this.F((-200),200),this.F(20,260),0.3,3.5,Game.White);
    if((this.prismHit>0)){
      return;
    }
    (this.prismHit=0.24);
    this.Snd(17,0.09,this.F(0.92,1.1),this.px);
    let pow=(0.5+(0.7*this.lv[5]));
    if((this.prismMain!==null)){
      for(let $i125=0,$a125=this.forks;$i125<$a125.length;$i125++){
        let a=$a125[$i125];
        this.HitAlien(a,pow,(((a.x-this.prismMain.x))*3),(((a.y-this.prismMain.y))*3));
      }
      this.HitAlien(this.prismMain,pow,0,(-400));
    }else{
      if(hitsBoss){
        for(let i=(-1);(i<=1);i++){
          this.HitBoss((((((((this.px-this.bx))/13)+(Voxels.Boss.w/2)))|0)+Math.imul(i,3)|0),(this.by+90),(pow*0.6));
        }
      }else{
        if(hitsUfo){
          this.HitUfo(pow);
        }
      }
    }
  }
  SeekStep(dt){
    if((this.lv[6]<=0)){
      return;
    }
    (this.seekFire-=dt);
    if((!this.fire||(this.seekFire>0))){
      return;
    }
    if((((this.aliens.length===0)&&!this.boss)&&!this.ufo)){
      return;
    }
    (this.seekFire=(0.78-(0.16*this.lv[6])));
    (this.seekSide=(-this.seekSide));
    this.seekers.push(Object.assign(new Seeker(),{x:(this.px+Math.imul(this.seekSide,40)),y:(this.py+4),ang:((-1.571)+(this.seekSide*this.F(1,1.5)))}));
    this.Snd(17,0.08,this.F(1.4,1.7),this.px);
  }
  Seekers(dt){
    for(let $i126=0,$a126=this.seekers;$i126<$a126.length;$i126++){
      let s=$a126[$i126];
      (s.t+=dt);
      if((s.t>2.6)){
        (s.dead=true);
        continue;
      }
      if(((s.target===null)||s.target.dead)){
        (s.target=null);
        let bd=1E+09;
        for(let $i127=0,$a127=this.aliens;$i127<$a127.length;$i127++){
          let a=$a127[$i127];
          if((a.dead||(a.y<(-20)))){
            continue;
          }
          let d=((Math.abs((a.x-s.x))+Math.abs((a.y-s.y)))-(((a.diveT>=0)?400:0)));
          for(let $i128=0,$a128=this.seekers;$i128<$a128.length;$i128++){
            let o=$a128[$i128];
            if((((o!==s)&&!o.dead)&&(o.target===a))){
              (d+=500);
            }
          }
          if((d<bd)){
            (bd=d);
            (s.target=a);
          }
        }
      }
      let has=(((s.target!==null)||this.boss)||this.ufo);
      let tx=((s.target!==null)?s.target.x:(this.boss?this.bx:this.ufoX)),ty=((s.target!==null)?s.target.y:(this.boss?this.by:122));
      if(has){
        let d=(Math.atan2((ty-s.y),(tx-s.x))-s.ang);
        while((d>3.141592653589793)){
          (d-=6.2832);
        }
        while((d<(-3.141592653589793))){
          (d+=6.2832);
        }
        let turn=(((3+(s.t*16)))*dt);
        (s.ang+=Game.Clamp(d,(-turn),turn));
      }
      let sp=(620+Math.min(600,(s.t*900)));
      (s.x+=((Game.Cos(s.ang)*sp)*dt));
      (s.y+=((Game.Sin(s.ang)*sp)*dt));
      let gx=((s.n>1)?(s.x-s.trail[2]):99),gy=((s.n>1)?(s.y-s.trail[3]):0);
      if((((gx*gx)+(gy*gy))>196)){
        $copy(s.trail,0,s.trail,2,54);
        (s.n=Math.min(28,(s.n+1|0)));
      }
      (s.trail[0]=s.x);
      (s.trail[1]=s.y);
      if((s.target!==null)){
        if(((Math.abs((tx-s.x))<32)&&(Math.abs((ty-s.y))<26))){
          (s.dead=true);
          this.HitAlien(s.target,2,(Game.Cos(s.ang)*700),(Game.Sin(s.ang)*700));
        }
      }else{
        if(this.boss){
          if(((Math.abs((this.bx-s.x))<170)&&(Math.abs((this.by-s.y))<66))){
            (s.dead=true);
            this.HitBoss(((((((s.x-this.bx))/13)+(Voxels.Boss.w/2)))|0),(this.by+90),2);
          }
        }else{
          if(((this.ufo&&(Math.abs((this.ufoX-s.x))<46))&&(Math.abs((122-s.y))<24))){
            (s.dead=true);
            this.HitUfo(2);
          }
        }
      }
      if(s.dead){
        this.Sparks(s.x,s.y,8,260,Game.SeekCol);
      }
    }
    $removeAll(this.seekers,((s)=>{
      return s.dead;
    }));
  }
  get MegaWidth(){
    return (((74*Game.Clamp((((this.MegaFire-this.megaT))*9),0,1))*Game.Clamp((this.megaT*5),0,1))+(Game.Sin((this.time*75))*3));
  }
  LaserLights(){
    if((this.megaT>this.MegaFire)){
      Voxels.AddLight(this.px,(this.py-40),260,this.MegaCol.Hot((1.4*((1-(((this.megaT-this.MegaFire))/0.45))))));
    }
    if(this.MegaOn){
      for(let y=0;(y<this.py);(y+=120)){
        Voxels.AddLight(this.px,y,330,this.MegaCol.Hot(1.2));
      }
    }
    if(this.PrismOn){
      for(let y=this.prismY;(y<this.py);(y+=130)){
        Voxels.AddLight(this.px,y,150,Game.White.Hot(0.7));
      }
      for(let i=0;(i<this.forks.length);i++){
        Voxels.AddLight(this.forks[i].x,this.forks[i].y,130,Game.Fork[i]);
      }
    }
    for(let $i129=0,$a129=this.seekers;$i129<$a129.length;$i129++){
      let s=$a129[$i129];
      Voxels.AddLight(s.x,s.y,110,Game.SeekCol.Hot(0.9));
    }
  }
  DrawLasers(){
    if((this.megaT>this.MegaFire)){
      let k=(1-(((this.megaT-this.MegaFire))/0.45));
      R.Glow(this.px,(this.py-54),(40+(90*k)),this.MegaCol.Hot((0.6+k)).Add());
      R.Glow(this.px,(this.py-54),(12+(34*k)),Game.White.Hot((1+k)).Add());
      R.Ring(this.px,(this.py-54),((130*((1-k)))+18),3,this.MegaCol.Hot(1.4).A(k).Add());
      R.Line$1(this.px,(this.py-40),this.px,(-80),(1.5+(2*k)),this.MegaCol.Hot(1.2).A((0.7*k)).Add());
    }
    if(this.MegaOn){
      let w=Math.max(1,this.MegaWidth);
      Game.Ray(this.px,(-80),(this.py-46),w,this.MegaCol);
      R.Glow(this.px,(this.py-50),(w*3.2),this.MegaCol.Hot(1.3).Add());
      R.Glow(this.px,(this.py-48),(w*2),Game.White.Hot(1.5).Add());
    }
    if(this.PrismOn){
      let f=(1+(0.25*Game.Sin((this.time*60))));
      Game.Streak(this.px,(this.py-46),this.px,this.prismY,(6*f),Col.Hex(14477567));
      if((this.prismMain!==null)){
        for(let i=0;(i<this.forks.length);i++){
          if(!this.forks[i].dead){
            Game.Streak(this.px,this.prismY,this.forks[i].x,this.forks[i].y,(4.5*f),Game.Fork[i]);
          }
        }
      }
      if((this.prismY>(-60))){
        R.Glow(this.px,this.prismY,46,Game.White.Hot(0.7).Add());
        R.Poly(this.px,this.prismY,19,3,(this.time*5),3,Game.White.Hot(1.6));
      }
    }
    for(let $i130=0,$a130=this.seekers;$i130<$a130.length;$i130++){
      let s=$a130[$i130];
      for(let i=1;(i<s.n);i++){
        let a=(1-(((i-1|0))/28)),b=(1-(i/28));
        R.Line$0(s.trail[(Math.imul(i,2)-2|0)],s.trail[(Math.imul(i,2)-1|0)],s.trail[Math.imul(i,2)],s.trail[(Math.imul(i,2)+1|0)],(9*a),Game.SeekCol.Hot((1.5*a)).Add(),Game.SeekCol.Hot((1.5*b)).Add());
        R.Line$0(s.trail[(Math.imul(i,2)-2|0)],s.trail[(Math.imul(i,2)-1|0)],s.trail[Math.imul(i,2)],s.trail[(Math.imul(i,2)+1|0)],(3.4*a),Game.White.Hot((1.6*a)).Add(),Game.White.Hot((1.6*b)).Add());
      }
      R.Glow(s.x,s.y,30,Game.SeekCol.Hot(1.2).Add());
    }
  }
  static Streak(x1,y1,x2,y2,w,c){
    let dx=(x2-x1),dy=(y2-y1),l=Math.sqrt(((dx*dx)+(dy*dy)));
    if((l<1)){
      return;
    }
    (dx/=l);
    (dy/=l);
    R.Lane(x1,y1,x2,y2,(w*9),c.Hot(0.55).Add(),c.Hot(0.55).Add());
    R.Lane(x1,y1,x2,y2,(w*3.8),c.Hot(1.5),c.Hot(1.5));
    R.Lane(x1,y1,x2,y2,(w*1.9),Game.White.Hot(1.9),Game.White.Hot(1.9));
    R.Glow(x2,y2,(w*6),c.Hot(0.9).Add());
  }
  static Strands(x,y0,y1,w,c,dir){
    let t=R.Time;
    let span=230;
    for(let y=(y0+((((((((dir*t)*1500))%span))+span))%span));(y<y1);(y+=span)){
      R.Pic$1(10,0,x,y,(w*1.5),((w*3)+40),0,c.Hot(0.4).Add());
    }
  }
  ChargeHud(){
    let ready=(this.charge>=1);
    let on=this.MegaCol.Hot((ready?(1.1+(0.25*Game.Sin((this.time*9)))):0.9));
    let v=((this.megaT>0)?Game.Clamp((this.megaT/this.MegaFire),0,1):this.charge);
    R.Rect(714,54,164,10,Col.Hex(1712684));
    R.Rect(714,54,(164*v),10,on);
    R.Rect(714,54,(164*v),4,Game.White.A(0.22));
    R.Text((ready?"MEGA LASER  [SHIFT]":"MEGA LASER"),878,70,15,(ready?on:Col.Hex(10003375)),1);
  }
  static SkillLine(k,rank){
    let p=$split(Game.Skills[k].each,new Uint16Array([59]),false),v=$split(p[1],new Uint16Array([32]),false);
    let n=((v.length>1)?$num(v[(Math.min(rank,v.length)-1|0)]):Math.imul($num(v[0]),rank));
    return $format(p[0],[n]);
  }
  Learn(ranks){
    $copy(ranks,0,this.skill,0,15);
    (this.pow*=(1+(0.08*this.skill[0])));
    (this.rate*=(1+(0.06*this.skill[1])));
    (this.topSpeed*=(1+(0.05*this.skill[10])));
    (this.MaxHp+=Math.imul(15,this.skill[5]));
    (this.hp=(this.hpShow=this.MaxHp));
    (this.lives+=this.skill[9]);
    (this.charge=((this.skill[13]===0)?0:((this.skill[13]>=3)?1:(0.33*this.skill[13]))));
    (this.shieldT=this.ShieldWait);
  }
  get ShieldWait(){
    return ((this.skill[8]===0)?0:(75-Math.imul(15,this.skill[8])|0));
  }
  get Big(){
    return (1+(0.12*this.skill[2]));
  }
  SkillStep(dt){
    if((((this.skill[8]===0)||this.shield)||!this.Alive)){
      return;
    }
    (this.shieldT-=dt);
    if((this.shieldT>0)){
      return;
    }
    (this.shieldT=this.ShieldWait);
    (this.shield=true);
    (this.shieldAt=this.time);
    this.Snd(5,0.35,1.3,this.px);
  }
  static SkillX(i){
    return (170+Math.imul((i/5|0),280)|0);
  }
  static SkillY(i){
    return (232+Math.imul((i%5),138)|0);
  }
  static SkillAt(x,y){
    for(let i=0;(i<15);i++){
      if((Game.Len((x-Game.SkillX(i)),(y-Game.SkillY(i)))<52)){
        return i;
      }
    }
    return (-1);
  }
  static OnBuy(x,y){
    return ((((x>604)&&(x<848))&&(y>936))&&(y<994));
  }
  static OnReset(x,y){
    return ((((x>604)&&(x<720))&&(y>1008))&&(y<1054));
  }
  static OnDone(x,y){
    return ((((x>732)&&(x<848))&&(y>1008))&&(y<1054));
  }
  static SkillBackdrop(t){
    R.Place(13,((t*30)+900),Col.Hex(8019199),Col.Hex(940700));
  }
  static SkillGlyph(k,x,y,c){
    if((k===0)){
      for(let i=(-1);(i<=1);i++){
        R.Line$0((x+Math.imul(i,9)),(y+13),(x+Math.imul(i,9)),((y-9)-(((i===0)?6:0))),5,c.A(0.35),c);
      }
    }else{
      if((k===1)){
        Game.Icon(0,x,y,c);
      }else{
        if((k===2)){
          R.Ring(x,y,14,2.6,c);
          for(let $i131=0,$a131=new Int32Array([(-1),1]);$i131<$a131.length;$i131++){
            let s=$a131[$i131];
            R.Line$1((x+Math.imul(s,8)),y,(x+Math.imul(s,20)),y,3,c);
            R.Line$1(x,(y+Math.imul(s,8)),x,(y+Math.imul(s,20)),3,c);
          }
          R.Disc(x,y,3.5,c);
        }else{
          if((k===3)){
            R.Tri((x+5),(y-17),c,(x-11),(y+3),c,(x+2),(y+3),c);
            R.Tri((x-5),(y+17),c,(x+11),(y-3),c,(x-2),(y-3),c);
          }else{
            if((k===4)){
              R.Rect((x-6),(y-19),12,30,c);
              R.Rect((x-15),(y-19),4,22,c.A(0.7));
              R.Rect((x+11),(y-19),4,22,c.A(0.7));
              R.Disc(x,(y+13),8,c);
            }else{
              if((k===5)){
                R.Quad((x-14),(y-14),(x+14),(y-14),(x+14),(y+2),(x-14),(y+2),c,c);
                R.Tri((x-14),(y+2),c,(x+14),(y+2),c,x,(y+18),c);
              }else{
                if((k===6)){
                  for(let i=0;(i<3);i++){
                    R.Quad((x-15),((y-14)+Math.imul(i,11)),(x+11),((y-14)+Math.imul(i,11)),(x+15),((y-6)+Math.imul(i,11)),(x-11),((y-6)+Math.imul(i,11)),c,c);
                  }
                }else{
                  if((k===7)){
                    Game.Icon(7,x,y,c);
                    R.Arc(x,y,20,2.4,(-0.6),2.2,c);
                    R.Arc(x,y,20,2.4,2.54,2.2,c);
                  }else{
                    if((k===8)){
                      Game.Icon(3,x,y,c);
                    }else{
                      if((k===9)){
                        R.Tri(x,(y-18),c,(x-15),(y+13),c,x,(y+7),c);
                        R.Tri(x,(y-18),c,(x+15),(y+13),c,x,(y+7),c);
                      }else{
                        if((k===10)){
                          R.Tri((x-9),(y-6),c,(x+9),(y-6),c,x,(y+19),c);
                          R.Rect((x-11),(y-15),22,7,c);
                        }else{
                          if((k===11)){
                            R.Arc(x,(y-1),15,7,0,3.1416,c);
                            R.Rect((x-15),(y-15),7,15,c);
                            R.Rect((x+8),(y-15),7,15,c);
                          }else{
                            if((k===12)){
                              R.Frame((x-16),(y-12),32,26,3,c);
                              R.Rect((x-3),(y-6),6,15,c);
                              R.Rect((x-8),(y-1.5),16,6,c);
                              R.Rect((x-6),(y-17),12,4,c);
                            }else{
                              if((k===13)){
                                R.Ring(x,y,17,3,c);
                                R.Line$1(x,y,(x+8),(y-9),3.6,c);
                                R.Disc(x,y,3.5,c);
                                for(let i=0;(i<5);i++){
                                  R.Disc((x+(Game.Cos((3.1416+(i*0.785)))*11)),(y+(Game.Sin((3.1416+(i*0.785)))*11)),1.6,c);
                                }
                              }else{
                                for(let i=0;(i<4);i++){
                                  R.Frame(((x-16)+Math.imul((i%2),17)),((y-16)+Math.imul((i/2|0),17)),15,15,2.6,c);
                                }
                                R.Rect(((x+1)+5.7),((y+1)+2.5),3.4,10,c);
                                R.Rect(((x+1)+2.5),((y+1)+5.7),10,3.4,c);
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  static SkillScene(p,sel,t,bought){
    Voxels.Lights.length=0;
    Game.Stars(t,(t*30),0.9);
    R.Rect((-1600),(-80),4100,1360,new Col().$c0(0.008,0.008,0.022,1).A(0.52));
    for(let i=0;(i<15);i++){
      if(((i%5)===4)){
        continue;
      }
      let x=Game.SkillX(i),y0=(Game.SkillY(i)+40),y1=(Game.SkillY((i+1|0))-40);
      let lit=(p.skills[i]>=Math.min(2,Game.Skills[i].top));
      let c=Game.BranchCol[(i/5|0)];
      if(!lit){
        R.Rect((x-1.5),(y0+30),3,((y1-y0)-30),Col.Hex(4871523).A(0.7));
        continue;
      }
      R.Line$1(x,(y0+30),x,y1,10,c.Hot(0.25).Add());
      R.Line$1(x,(y0+30),x,y1,3,c.Hot(1.2));
      let u=((((t*0.7)+(i*0.17)))%1);
      R.Glow(x,((y0+30)+((((y1-y0)-30))*u)),14,c.Hot(1.2).Add());
    }
    for(let i=0;(i<15);i++){
      let x=Game.SkillX(i),y=Game.SkillY(i),r=(((i%5)===4)?42:36);
      let c=Game.BranchCol[(i/5|0)];
      let open=p.Reachable(i),own=(p.skills[i]>0),full=(p.skills[i]>=Game.Skills[i].top),can=p.CanBuy(i);
      let beat=(0.5+(0.5*Game.Sin((t*4))));
      if(own){
        R.Glow(x,y,(r*2.2),c.Hot((full?0.42:0.25)).Add());
      }else{
        if(can){
          R.Glow(x,y,(r*2),c.Hot((0.1+(0.14*beat))).Add());
        }
      }
      R.Disc(x,y,r,Col.Mix(Col.Hex(790808),c,(own?0.2:0.05)));
      R.Pic$1(12,0,x,y,(r*1.22),(r*1.22),0,((open?c:Col.Hex(5595246))).Hot((own?1.2:0.75)));
      Game.SkillGlyph(i,x,y,(own?Col.Mix(c,Game.White,0.45):(open?c.A(0.95):Col.Hex(5924211))));
      if((i===sel)){
        for(let j=0;(j<4);j++){
          R.Arc(x,y,((r+12)+(2.5*Game.Sin((t*5)))),3,((j*1.571)+0.485),0.6,Game.Amber.Hot(1.3));
        }
        if((bought<0.6)){
          let k=(1-(bought/0.6));
          R.Ring(x,y,(r+(110*bought)),(5*k),c.Hot((1.8*k)).Add());
          R.Glow(x,y,(r*3),c.Hot(((1.2*k)*k)).Add());
        }
      }
    }
  }
  static SkillText(p,sel,buy,reset,done){
    let dim=Col.Hex(11845065),gold=Col.Hex(16765514);
    R.Text("SKILL TREE",40,24,54,Game.Cream,(-1));
    let free=((p.Points)+$s((((p.Points===1)?" point":" points"))));
    Game.Star((834-R.Width(free,30)),55,17,0,((p.Points>0)?gold:Col.Hex(5595246)));
    R.Text(free,860,38,30,((p.Points>0)?gold:dim),1);
    for(let b=0;(b<3);b++){
      R.Text(Game.Branches[b],Game.SkillX(Math.imul(b,5)),128,27,Game.BranchCol[b],0);
    }
    for(let i=0;(i<15);i++){
      let x=Game.SkillX(i),y=(Game.SkillY(i)+((((i%5)===4)?48:42)));
      let top=Game.Skills[i].top;
      let open=p.Reachable(i);
      R.Text(Game.Skills[i].name,x,y,17,((i===sel)?Game.Amber:(open?Game.Cream:Col.Hex(9082018))),0);
      for(let j=0;(j<top);j++){
        R.Rect((((x-Math.imul(top,11))+Math.imul(j,22))+2),(y+21),18,5,((j<p.skills[i])?Game.BranchCol[(i/5|0)]:Col.Hex(3029059)));
      }
    }
    let s=Game.Skills[sel];
    let have=p.skills[sel];
    let full=(have>=s.top),can=p.CanBuy(sel);
    let c=Game.BranchCol[(sel/5|0)];
    R.Rect(40,908,820,230,Game.Ink.A(0.9));
    R.Rect(40,908,5,230,c);
    R.Text(s.name,66,922,38,Game.Cream,(-1));
    R.Text(s.what,68,972,20,dim,(-1));
    R.Text(((have>0)?("Now: "+$s(Game.SkillLine(sel,have))):"Not learned yet"),68,1012,22,((have>0)?c:dim),(-1));
    if(!full){
      R.Text(("Next: "+$s(Game.SkillLine(sel,(have+1|0)))),68,1044,22,Game.Cream,(-1));
    }
    let why=(full?"Fully upgraded":(!p.Reachable(sel)?("First learn 2 levels of "+$s(Game.Skills[(sel-1|0)].name)):((p.Points<s.cost)?($s(($s(("Costs "+(s.cost)))+$s((((s.cost===1)?" point":" points")))))+". Earn stars in missions."):($s(("Costs "+(s.cost)))+$s((((s.cost===1)?" point":" points")))))));
    R.Text(why,68,1090,20,(can?gold:dim),(-1));
    R.Rect(604,936,244,58,(can?((buy?Game.Amber.Hot(1.1):Game.Amber)):Col.Hex(2765372)));
    R.Text((full?"MAX":"UPGRADE"),726,949,29,(can?Game.Ink:dim),0);
    R.Rect(604,1008,116,46,(reset?Col.Hex(3424334):Col.Hex(2304821)));
    R.Text("Reset (R)",662,1020,20,Game.Cream,0);
    R.Rect(732,1008,116,46,(done?Col.Hex(3424334):Col.Hex(2304821)));
    R.Text("Map (Esc)",790,1020,20,Game.Cream,0);
    R.Text("Arrows to choose, Enter to upgrade. Each star is one point. Reset gives every point back.",450,1160,18,dim,0);
  }
}
class Audio {
  static sfx=null;
  static layers=null;
  static LayerTarget=null;
  static Muffle=false;
  static Mute=false;
  static Volume=0;
  static Tempo=0;
  static rnd=null;
  static Scene=null;
  static SceneOn=false;
  static MusicMs=0;
  static Song=0;
  static theme=null;
  static aim=null;
  static Keys7=null;
  static Songs=null;
  static Playing=0;
  static ComposeMs=0;
  constructor(){
  }
  static N(){
    return (((Audio.rnd.NextDouble()*2)-1));
  }
  static Sin(ph){
    return Math.sin(((ph*3.141592653589793)*2));
  }
  static Make(secs,g){
    let n=(((secs*44100))|0);
    let b=new Float32Array(n);
    for(let i=0;(i<n);i++){
      let u=(i/n),edge=Math.min(1,Math.min((i/60),(((n-i|0))/200)));
      (b[i]=(g((i/44100),u)*edge));
    }
    return b;
  }
  static Sweep(secs,f0,f1,noise,lp,decay,square){
    let ph=0;
    let y=0;
    return Audio.Make(secs,((t,u)=>{
      (ph+=(((f0*Math.pow((f1/f0),u)))/44100));
      let s=Audio.Sin(ph);
      if((square>0)){
        (s=((s*((1-square)))+(((((s>0)?1:(-1)))*square)*0.6)));
      }
      (s=((s*((1-noise)))+(Audio.N()*noise)));
      (y+=(((s-y))*lp));
      return (y*Math.exp(((-decay)*u)));
    }));
  }
  static Notes(freqs,step,ring,bright){
    return Audio.Make(((step*freqs.length)+ring),((t,u)=>{
      let s=0;
      for(let i=0;(i<freqs.length);i++){
        let q=(t-(i*step));
        if((q<0)){
          continue;
        }
        let e=(Math.exp((((-q)*5)/ring))*Math.min(1,(q*300)));
        (s+=(((Audio.Sin((q*freqs[i]))+((bright*Audio.Sin(((q*freqs[i])*2.01)))*Math.exp(((-q)*14)))))*e));
      }
      return (s*0.4);
    }));
  }
  static MakeSfx(){
    (Audio.sfx[0]=Audio.Sweep(0.085,1150,260,0.12,0.45,4,0.5));
    (Audio.sfx[1]=Audio.Sweep(0.05,520,240,0.55,0.5,4,0));
    (Audio.sfx[2]=Audio.Sweep(0.26,330,52,0.5,0.28,4.5,0.2));
    (Audio.sfx[3]=Audio.Sweep(0.95,170,28,0.55,0.16,4,0.1));
    let y=0;
    (Audio.sfx[4]=Audio.Make(0.6,((t,u)=>{
      (y+=(((Audio.N()-y))*((0.06+((0.5*u)*((1-u)))))));
      return ((y*((1-u)))*1.6);
    })));
    (Audio.sfx[5]=Audio.Make(0.42,((t,u)=>{
      return (((Audio.Sin(((t*1320)+((0.9*Audio.Sin((t*1987)))*((1-u)))))*Math.exp(((-6)*u)))*0.55)+((Audio.N()*Math.exp(((-50)*u)))*0.5));
    })));
    (Audio.sfx[6]=Audio.Sweep(0.6,300,38,0.35,0.3,3,0.7));
    (Audio.sfx[7]=Audio.Sweep(0.12,420,190,0.1,0.3,4,0.3));
    (Audio.sfx[8]=Audio.Notes(new Float32Array([440,523.25,659.25,880]),0.09,0.7,0.4));
    (Audio.sfx[9]=Audio.Notes(new Float32Array([523.25,783.99,1046.5]),0.05,0.5,0.5));
    (Audio.sfx[10]=Audio.Make(1.5,((t,u)=>{
      let f=((((t%0.5))<0.25)?220:165);
      let s=Audio.Sin((t*f));
      return (((((s>0)?0.3:(-0.3)))*((1-u)))+((s*0.3)*((1-u))));
    })));
    (Audio.sfx[11]=Audio.Notes(new Float32Array([440,349.23,261.63,220]),0.2,1.4,0.3));
    (Audio.sfx[12]=Audio.Sweep(0.035,700,620,0,0.6,3,0));
    (Audio.sfx[13]=Audio.Make(0.5,((t,u)=>{
      return ((Audio.Sin(((t*620)+(9*Audio.Sin((t*8)))))*0.3)*Math.sin((3.141592653589793*u)));
    })));
    (Audio.sfx[14]=Audio.Sweep(0.16,92,44,0.02,0.5,4,0.25));
    (Audio.sfx[17]=Audio.Sweep(0.15,1900,300,0.1,0.6,4,0.45));
    let ma=0,mb=0;
    let my=0;
    (Audio.sfx[16]=Audio.Make(2.25,((t,u)=>{
      let lit=(t>0.45);
      let f=(lit?(62+(5*Math.sin((t*40)))):(180+(((2600*t)*t)*2)));
      (ma+=(f/44100));
      (mb+=((f*1.013)/44100));
      let s=(lit?(((((((ma-Math.floor(ma)))+((mb-Math.floor(mb))))-1))+(Audio.N()*0.35))+(Audio.Sin((ma*8))*0.25)):(((Audio.Sin(ma)*0.35)*t)*2));
      (my+=(((s-my))*((lit?0.3:0.8))));
      return (my*((lit?(Math.min(1,(((2.25-t))*3))*0.75):1)));
    })));
    (Audio.sfx[18]=Audio.Make(0.36,((t,u)=>{
      let s=0;
      for(let $i100=0,$a100=new Float32Array([82.4,83.1,123.6,165.5,247.9]);$i100<$a100.length;$i100++){
        let f=$a100[$i100];
        let p=(t*f);
        (s+=((((p-Math.floor(p)))*2)-1));
      }
      (s=(Math.tanh((s*0.75))*((0.72+(0.28*Audio.Sin((t*27)))))));
      let w=Math.sin((3.141592653589793*u));
      return ((((((s*0.52)+(Audio.Sin(((t*1980)+(2.6*Audio.Sin((t*164)))))*0.16))+(Audio.N()*0.1)))*w)*w);
    })));
    let ba=0;
    (Audio.sfx[19]=Audio.Make(0.55,((t,u)=>{
      (ba+=(((150+(2900*Math.exp(((-t)*13)))))/44100));
      let p=(ba-Math.floor(ba));
      let s=((Audio.Sin(ba)*0.55)+((((p*2)-1))*0.35));
      (s*=(0.75+(0.25*Audio.Sin((t*58)))));
      return Math.tanh((((((s*Math.exp(((-t)*6.5)))+((Audio.N()*Math.exp(((-t)*34)))*0.8))+((Audio.Sin((t*62))*Math.exp(((-t)*9)))*0.7)))*1.5));
    })));
    let wa=0,sb=0,sc=0;
    let fl=0;
    let ch=new Float64Array(6);
    let cf=new Float32Array([55,55.5,82.6,110.7,165.4,220.9]);
    (Audio.sfx[20]=Audio.Make(2.6,((t,u)=>{
      if((t<0.45)){
        let q=(t/0.45);
        (wa+=(((140+((2300*q)*q)))/44100));
        return ((((((Audio.Sin(wa)*0.45)+(Audio.Sin((wa*1.5))*0.25))+((Audio.N()*0.18)*q)))*q)*((0.65+(0.35*Audio.Sin((t*((14+(60*q)))))))));
      }
      let z=(t-0.45),end=Math.min(1,(((2.6-t))*2.2)),s=0;
      for(let i=0;(i<6);i++){
        (ch[i]+=((cf[i]*((1+(0.1*Math.exp(((-z)*7))))))/44100));
        (s+=((((ch[i]-Math.floor(ch[i])))*2)-1));
      }
      let wob=(0.5+(0.5*Audio.Sin((z*8.5))));
      (fl+=(((Math.tanh((s*0.7))-fl))*((0.16+(0.42*wob)))));
      (sb+=(((38+(150*Math.exp(((-z)*9)))))/44100));
      (sc+=((((1040-(170*z))+(34*Math.sin((z*46)))))/44100));
      let boom=(Audio.Sin(sb)*((0.35+(0.85*Math.exp(((-z)*3.2)))))),blast=(Audio.N()*((0.16+(0.85*Math.exp(((-z)*11)))))),scream=((((sc-Math.floor(sc))-0.5))*0.24);
      return ((Math.tanh(((((((fl*0.75)+(boom*0.8))+(blast*0.55))+scream))*1.25))*0.92)*end);
    })));
    (Audio.sfx[15]=Audio.Make(0.16,((t,u)=>{
      let s=Audio.Sin(((t*110)+(1.5*Audio.Sin((t*331)))));
      return ((((((s>0)?0.3:(-0.3)))+(Audio.N()*0.12)))*Math.sin((3.141592653589793*u)));
    })));
  }
  static Hz(midi){
    return (440*Math.pow(2,(((midi-69|0))/12)));
  }
  static AddTo(b,at,s,g){
    for(let i=0;(i<s.length);i++){
      (b[(((at+i|0))%b.length)]+=(s[i]*g));
    }
  }
  static Pluck(f,secs,bright,decay){
    let ph=0;
    let y=0;
    return Audio.Make(secs,((t,u)=>{
      (ph+=(f/44100));
      let saw=((((ph-Math.floor(ph)))*2)-1);
      (y+=(((saw-y))*((0.02+(bright*Math.exp(((-t)*16)))))));
      return (y*Math.exp(((-t)*decay)));
    }));
  }
  static Edge(t,dt){
    if((t<dt)){
      (t/=dt);
      return ((((t+t)-(t*t))-1));
    }
    if((t>(1-dt))){
      (t=(((t-1))/dt));
      return (((((t*t)+t)+t)+1));
    }
    return 0;
  }
  static Saw(ph,dt){
    (ph-=Math.floor(ph));
    return ((((2*ph)-1))-Audio.Edge(ph,dt));
  }
  static Pulse(ph,dt,duty){
    return (((Audio.Saw(ph,dt)-Audio.Saw((ph+duty),dt)))*0.5);
  }
  static Tone(f,secs,duty,open,decay,vib){
    let ph=0;
    let y=0;
    let rel=Math.min(0.05,(secs*0.3));
    return Audio.Make(secs,((t,u)=>{
      let dt=((f*((1+((vib*Math.min(1,(Math.max(0,(t-0.12))*6)))*Math.sin((t*38))))))/44100);
      (ph+=dt);
      let s=((duty>0)?Audio.Pulse(ph,dt,duty):Audio.Saw(ph,dt));
      (y+=(((s-y))*open));
      return (((y*((0.55+(0.45*Math.exp(((-t)*12))))))*Math.exp(((-t)*decay)))*Math.min(1,(((secs-t))/rel)));
    }));
  }
  static MakeMusic(){
    let sw=$Stopwatch.StartNew();
    for(let i=0;(i<4);i++){
      (Audio.layers[i]=new Float32Array(1058304));
    }
    let root=new Int32Array([33,33,29,31,33,33,36,31,29,31,33,36,29,31,28,28]);
    let minor=new Int32Array([0,3,7,12]),major=new Int32Array([0,4,7,12]);
    let bass=new Int32Array([0,(-1),0,0,12,(-1),0,0,0,(-1),0,0,12,(-1),7,12]),arp=new Int32Array([0,1,2,3,2,1,2,3,0,2,1,3,2,3,1,2]);
    let tune=new Int32Array([69,0,76,0,74,72,74,76,72,0,69,0,0,67,69,71,72,0,77,0,76,74,72,74,74,0,71,0,67,69,71,74,69,0,76,0,74,72,74,76,81,0,79,0,76,0,74,76,79,0,76,0,72,74,76,79,74,0,0,0,71,72,74,76,77,0,76,77,81,0,77,0,79,0,77,79,83,0,79,0,84,0,83,81,76,0,81,0,79,0,76,0,72,76,79,84,81,0,77,0,81,0,84,0,83,0,79,0,83,0,86,0,88,0,83,0,80,0,83,0,88,0,86,83,80,76,80,83]);
    let low=new Map(),mids=new Map(),high=new Map();
    for(let c=0;(c<16);c++){
      let at=Math.imul(c,66144);
      let tri=((root[c]===33)?minor:major);
      for(let i=0;(i<16);i++){
        if((bass[i]>=0)){
          let n=(root[c]+bass[i]|0);
          let s;
          if(!$tryGet(low,n,{get v(){return s;},set v($v){s=$v;}})){
            let f=Audio.Hz(n);
            let p=Audio.Pluck(f,0.13,0.42,7),q=Audio.Tone(f,0.13,0.5,0.1,4,0);
            for(let j=0;(j<p.length);j++){
              (p[j]=((p[j]*0.8)+(q[j]*0.7)));
            }
            $put(low,n,(s=p));
          }
          Audio.AddTo(Audio.layers[0],(at+Math.imul(i,4134)|0),s,(((i%4)===0)?0.5:0.4));
        }
        let a=((root[c]+36|0)+tri[arp[i]]|0);
        let h;
        if(!$tryGet(high,a,{get v(){return h;},set v($v){h=$v;}})){
          $put(high,a,(h=Audio.Tone(Audio.Hz(a),0.1,0.125,0.55,14,0)));
        }
        Audio.AddTo(Audio.layers[2],(at+Math.imul(i,4134)|0),h,0.22);
        Audio.AddTo(Audio.layers[2],((at+Math.imul(i,4134)|0)+12402|0),h,0.06);
        if((((i%4)===2)||(i===15))){
          for(let k=0;(k<3);k++){
            let m=((root[c]+24|0)+tri[k]|0);
            let s;
            if(!$tryGet(mids,m,{get v(){return s;},set v($v){s=$v;}})){
              (s=Audio.Tone((Audio.Hz(m)*0.995),0.17,0,0.3,5,0));
              let s2=Audio.Tone((Audio.Hz(m)*1.006),0.17,0,0.3,5,0);
              for(let j=0;(j<s.length);j++){
                (s[j]+=s2[j]);
              }
              $put(mids,m,s);
            }
            Audio.AddTo(Audio.layers[0],(at+Math.imul(i,4134)|0),s,0.13);
          }
        }
      }
    }
    for(let i=0;(i<1058304);i++){
      (Audio.layers[0][i]*=(0.4+(0.6*Math.min(1,(((i%16536))/6945.1196)))));
    }
    for(let i=0;(i<tune.length);i++){
      if((tune[i]===0)){
        continue;
      }
      let held=1;
      while((((i+held|0)<tune.length)&&(tune[(i+held|0)]===0))){
        held++;
      }
      let secs=((Math.imul(Math.imul(held,4134),2)/44100)*0.96);
      let at=Math.imul(Math.imul(i,4134),2);
      let a=Audio.Tone((Audio.Hz(tune[i])*0.998),secs,0.25,0.45,1.2,0.006),b=Audio.Tone((Audio.Hz(tune[i])*1.004),secs,0.5,0.3,1.2,0.006);
      for(let j=0;(j<a.length);j++){
        (a[j]=((a[j]*0.7)+(b[j]*0.5)));
      }
      Audio.AddTo(Audio.layers[2],at,a,0.62);
      Audio.AddTo(Audio.layers[2],(at+12402|0),a,0.17);
      Audio.AddTo(Audio.layers[2],(at+24804|0),a,0.08);
      Audio.AddTo(Audio.layers[3],at,Audio.Tone(Audio.Hz((tune[i]+12|0)),secs,0.25,0.5,3,0.006),0.09);
    }
    let kp=0;
    let kick=Audio.Make(0.24,((t,u)=>{
      (kp+=(((48+(210*Math.exp(((-t)*46)))))/44100));
      return ((Audio.Sin(kp)*Math.exp(((-t)*11)))+((Audio.N()*Math.exp(((-t)*420)))*0.5));
    }));
    let hp=0;
    let hat=Audio.Make(0.045,((t,u)=>{
      let x=Audio.N(),o=(x-hp);
      (hp=x);
      return (o*Math.exp(((-t)*95)));
    })),open=Audio.Make(0.15,((t,u)=>{
      let x=Audio.N(),o=(x-hp);
      (hp=x);
      return (o*Math.exp(((-t)*22)));
    }));
    let sy=0;
    let snare=Audio.Make(0.22,((t,u)=>{
      let x=Audio.N();
      (sy+=(((x-sy))*0.62));
      let clap=((t<0.03)?(0.55+(0.45*Math.exp(((-((t%0.01)))*300)))):Math.exp(((-((t-0.03)))*21)));
      return ((sy*clap)+((Audio.Sin((t*195))*Math.exp(((-t)*32)))*0.6));
    }));
    let cy=0;
    let crash=Audio.Make(1.5,((t,u)=>{
      let x=Audio.N(),o=(x-cy);
      (cy=x);
      return (o*Math.exp(((-t)*3.2)));
    }));
    let tp=0;
    let tom=Audio.Make(0.2,((t,u)=>{
      (tp+=(((95+(90*Math.exp(((-t)*20)))))/44100));
      return (Audio.Sin(tp)*Math.exp(((-t)*14)));
    }));
    for(let b=0;(b<64);b++){
      let at=Math.imul(b,16536);
      let fill=((b%32)===31);
      Audio.AddTo(Audio.layers[1],at,kick,0.8);
      if(((b%2)===1)){
        Audio.AddTo(Audio.layers[1],at,snare,0.42);
      }
      Audio.AddTo(Audio.layers[1],(at+8268|0),open,0.15);
      Audio.AddTo(Audio.layers[1],at,hat,0.1);
      if(((b%8)===6)){
        Audio.AddTo(Audio.layers[1],(at+12402|0),kick,0.55);
      }
      for(let q=0;(q<4);q++){
        Audio.AddTo(Audio.layers[3],(at+Math.imul(q,4134)|0),hat,(((q%2)===0)?0.1:0.17));
        if(fill){
          Audio.AddTo(Audio.layers[1],(at+Math.imul(q,4134)|0),snare,(0.2+(q*0.07)));
        }
      }
      if(((b%4)===3)){
        Audio.AddTo(Audio.layers[3],(at+8268|0),tom,0.38);
        Audio.AddTo(Audio.layers[3],(at+12402|0),tom,0.45);
      }
      if(((b%32)===0)){
        Audio.AddTo(Audio.layers[1],at,crash,0.16);
      }
    }
    Audio.KeepTheme();
    (Audio.MusicMs=sw.ElapsedMilliseconds);
  }
  static Inst(kind,f,secs){
    let a=0,b=0,c=0,d=0;
    let y=0,rel=Math.min(0.05,(secs*0.3)),open=((kind===0)?0.42:((kind===1)?0.46:((kind===3)?0.34:((kind===4)?0.26:((kind===7)?0.07:1)))));
    let o=Audio.Make(secs,((t,u)=>{
      let wob=(((((kind===6)?0.008:0.005))*Math.min(1,(Math.max(0,(t-0.12))*6)))*Math.sin((t*37))),dt=((f*((1+((((kind===7)||(kind===2))?0:wob)))))/44100);
      (a+=dt);
      (b+=(dt*1.006));
      (c+=(dt*0.9945));
      (d+=(dt*1.5));
      let s,e;
      {
        switch(kind){
          case 0:
            (s=((Audio.Pulse(a,dt,0.25)*0.7)+(Audio.Pulse(b,dt,0.5)*0.5)));
            (e=(0.55+(0.45*Math.exp(((-t)*12)))));
            break;
          case 1:
            (s=((((Audio.Saw(a,dt)+Audio.Saw(b,dt))+Audio.Saw(c,dt)))*0.4));
            (e=(0.7+(0.3*Math.exp(((-t)*8)))));
            break;
          case 2:
            (s=(Audio.Sin((a+((0.34*Math.exp(((-t)*6)))*Math.sin(((a*3.5)*6.28318)))))+((0.22*Audio.Sin((a*2.76)))*Math.exp(((-t)*11)))));
            (e=Math.exp(((-t)*3.4)));
            break;
          case 3:
            (s=Audio.Pulse(a,dt,0.5));
            (e=(0.6+(0.4*Math.exp(((-t)*10)))));
            break;
          case 4:
            (s=Math.tanh(((((Audio.Saw(a,dt)+(Audio.Saw(b,dt)*0.8))+(Audio.Saw(d,(dt*1.5))*0.55)))*2.1)));
            (e=(0.82+(0.18*Math.exp(((-t)*9)))));
            break;
          case 5:
            (s=((((Audio.Sin(a)+(0.6*Audio.Sin((a*2))))+(0.42*Audio.Sin((a*3))))+(0.28*Audio.Sin((a*4))))+(0.16*Audio.Sin((a*6)))));
            (e=(0.9+(0.4*Math.exp(((-t)*60)))));
            break;
          case 6:
            (s=(((Audio.Sin(a)+(0.26*Audio.Sin((a*2))))+(0.12*Audio.Sin((a*3))))+(Audio.N()*0.035)));
            (e=Math.min(1,(t*26)));
            break;
          default:
            (s=((Audio.Saw(a,dt)+Audio.Saw(b,dt))+Audio.Saw(c,dt)));
            (e=(Math.min(1,(t*5))*Math.min(1,(((secs-t))*5))));
            break;
        }
      }
      (y+=(((s-y))*open));
      return ((y*e)*Math.min(1,(((secs-t))/rel)));
    }));
    return Audio.Even(o,0.3);
  }
  static Low(kind,f,secs){
    let a=0;
    let y=0,lo=0,band=0,rel=Math.min(0.03,(secs*0.3));
    let o=Audio.Make(secs,((t,u)=>{
      let dt=(f/44100);
      (a+=dt);
      let s,e=(0.55+(0.45*Math.exp(((-t)*9))));
      {
        switch(kind){
          case 0:
            (y+=(((((Audio.Saw(a,dt)*0.8)+(Audio.Pulse(a,dt,0.5)*0.6))-y))*((0.05+(0.38*Math.exp(((-t)*16)))))));
            (s=y);
            (e=Math.exp(((-t)*5)));
            break;
          case 1:
            (s=Audio.Sin((a+((((0.16+(0.34*Math.exp(((-t)*5))))+(0.1*Math.sin((t*40)))))*Math.sin(((a*2)*6.28318))))));
            (y+=(((Math.tanh((((s+(Audio.Saw((a*1.004),dt)*0.5)))*1.7))-y))*0.22));
            (s=y);
            break;
          case 2:
            (s=Math.tanh((((Audio.Sin(a)+(0.35*Audio.Sin((a*2)))))*1.6)));
            (y+=(((Audio.Pulse(a,dt,0.5)-y))*0.07));
            (s=((s*0.8)+(y*0.5)));
            break;
          default:
            {
              let fc=(2*Audio.Sin((Math.min(0.16,((((f*3)+(2600*Math.exp(((-t)*15)))))/44100))*0.5)));
              (lo+=(fc*band));
              let hi=((Audio.Saw(a,dt)-lo)-(0.32*band));
              (band+=(fc*hi));
              (s=Math.tanh((lo*1.3)));
              break;
            }
        }
      }
      return ((s*e)*Math.min(1,(((secs-t))/rel)));
    }));
    return Audio.Even(o,0.34);
  }
  static Even(o,want){
    let n=Math.min(o.length,8820);
    let e=0;
    let top=0;
    for(let i=0;(i<n);i++){
      (e+=(o[i]*o[i]));
      (top=Math.max(top,Math.abs(o[i])));
    }
    let g=(want/Math.max(0.02,Math.sqrt((e/n))));
    if(((top*g)>1)){
      (g=(1/top));
    }
    for(let i=0;(i<o.length);i++){
      (o[i]*=g);
    }
    return o;
  }
  static Knock(kind){
    let p=0;
    if((kind===1)){
      return Audio.Make(0.26,((t,u)=>{
        return ((((((Audio.Sin(((t*523)+(0.8*Math.sin((t*5310)))))+(Audio.Sin((t*811))*0.7))+(Audio.Sin((t*1377))*0.5))+(Audio.N()*Math.exp(((-t)*90)))))*Math.exp(((-t)*19)))*0.45);
      }));
    }
    if((kind===2)){
      return Audio.Make(0.13,((t,u)=>{
        (p+=(((270+(120*Math.exp(((-t)*60)))))/44100));
        return (((Audio.Sin(p)+((Audio.N()*Math.exp(((-t)*260)))*0.5)))*Math.exp(((-t)*32)));
      }));
    }
    return Audio.Make(0.22,((t,u)=>{
      (p+=(((92+(95*Math.exp(((-t)*20)))))/44100));
      return (Audio.Sin(p)*Math.exp(((-t)*13)));
    }));
  }
  static Tune(c){
    return (((c>=48)&&(c<=57))?(c-48|0):(((c>=65)&&(c<=69))?((c-65|0)+10|0):(((c>=120)&&(c<=122))?((c-120|0)-3|0):(-99))));
  }
  static Rung(scale,n){
    let o=0;
    while((n<0)){
      (n+=7);
      (o-=12);
    }
    while((n>6)){
      (n-=7);
      (o+=12);
    }
    return (scale[n]+o|0);
  }
  static Beat(c){
    return ((c===120)?1:((c===111)?0.42:0));
  }
  static Rms(b){
    let e=0;
    for(let i=0;(i<b.length);i++){
      (e+=(b[i]*b[i]));
    }
    return Math.sqrt((e/b.length));
  }
  static Compose(id){
    let w=$split(Audio.Songs[(id-1|0)],new Uint16Array([32]),false);
    let step=(((661500/$num(w[0])))|0),bar=Math.imul(step,16),len=Math.imul(bar,32),key=$num(w[1]);
    let scale=new Int32Array(7);
    for(let $i0=0,$a0=Audio.Keys7;$i0<$a0.length;$i0++){
      let k=$a0[$i0];
      if(k.startsWith(w[2])){
        let q=$split(k,new Uint16Array([32]),false);
        for(let i=0;(i<7);i++){
          (scale[i]=$num(q[(i+1|0)]));
        }
      }
    }
    let bass=w[5],stab=w[7],arp=w[8],kicks=w[10],snares=w[11],hats=w[12],opens=w[13],knocks=w[14],form=($s(w[24])+$s(w[25]));
    let low=$num(w[6]),arpKind=$num(w[9]),leadA=$num(w[16]),leadB=$num(w[17]);
    let pad=$num(w[18]);
    let l=new Array(4).fill(null);
    for(let i=0;(i<4);i++){
      (l[i]=new Float32Array(len));
    }
    let made=new Map();
    let chord=new Int32Array(32);
    let prog=($s(($s(($s(w[3])+$s(w[3])))+$s(w[4])))+$s(w[4]));
    for(let c=0;(c<32);c++){
      let at=Math.imul(c,bar),deg=(prog.charCodeAt(c)-49|0),root=(key+Audio.Rung(scale,deg)|0);
      if((root>38)){
        (root-=12);
      }
      (chord[c]=((deg<=3)?deg:(deg-7|0)));
      for(let i=0;(i<16);i++){
        let n=((bass.charCodeAt(i)===48)?0:((bass.charCodeAt(i)===53)?7:((bass.charCodeAt(i)===56)?12:(-1))));
        if((n>=0)){
          let held=1;
          while((((i+held|0)<16)&&(bass.charCodeAt((i+held|0))===45))){
            held++;
          }
          Audio.AddTo(l[0],(at+Math.imul(i,step)|0),Audio.Note(made,(10+low|0),(root+n|0),held,step),(((i%4)===0)?0.5:0.42));
        }
        if((stab.charCodeAt(i)===120)){
          for(let k=0;(k<3);k++){
            Audio.AddTo(l[0],(at+Math.imul(i,step)|0),Audio.Note(made,1,(((root+24|0)+Audio.Rung(scale,(deg+Math.imul(k,2)|0))|0)-Audio.Rung(scale,deg)|0),2,step),0.11);
          }
        }
        let r=(arp.charCodeAt(i)-48|0);
        if(((r>=0)&&(r<=9))){
          let s=Audio.Note(made,arpKind,((((root+36|0)+Audio.Rung(scale,(deg+Math.imul((r%3),2)|0))|0)-Audio.Rung(scale,deg)|0)+Math.imul((r/3|0),12)|0),((arpKind===2)?3:1),step);
          Audio.AddTo(l[2],(at+Math.imul(i,step)|0),s,0.13);
          Audio.AddTo(l[2],(at+Math.imul(((i+3|0)),step)|0),s,0.04);
        }
      }
      if((pad>0)){
        for(let k=0;(k<3);k++){
          Audio.AddTo(l[0],at,Audio.Note(made,7,(((root+24|0)+Audio.Rung(scale,(deg+Math.imul(k,2)|0))|0)-Audio.Rung(scale,deg)|0),17,step),(0.12*pad));
        }
      }
    }
    for(let p=0;(p<form.length);p++){
      let line=w[((19+form.charCodeAt(p)|0)-97|0)];
      let kind=((p<8)?leadA:leadB);
      for(let i=0;(i<16);i++){
        let n=Audio.Tune(line.charCodeAt(i));
        if((n<(-9))){
          continue;
        }
        let held=1;
        while((((i+held|0)<16)&&(line.charCodeAt((i+held|0))===46))){
          held++;
        }
        let c=(Math.imul(p,2)+(i/8|0)|0),m=((key+(((key>33)?24:36))|0)+Audio.Rung(scale,(chord[c]+n|0))|0),at=Math.imul(((Math.imul(p,32)+Math.imul(i,2)|0)),step);
        if((m>91)){
          (m-=12);
        }
        if((m<60)){
          (m+=12);
        }
        let s=Audio.Note(made,kind,m,Math.imul(held,2),step);
        Audio.AddTo(l[2],at,s,0.34);
        Audio.AddTo(l[2],(at+Math.imul(step,3)|0),s,0.1);
        Audio.AddTo(l[2],(at+Math.imul(step,6)|0),s,0.05);
        Audio.AddTo(l[3],at,Audio.Note(made,((kind===4)?0:kind),(m+12|0),Math.imul(held,2),step),0.055);
      }
    }
    let kp=0;
    let hp=0,sy=0,cy=0;
    let kick=Audio.Make(0.24,((t,u)=>{
      (kp+=(((47+(215*Math.exp(((-t)*46)))))/44100));
      return ((Audio.Sin(kp)*Math.exp(((-t)*11)))+((Audio.N()*Math.exp(((-t)*420)))*0.5));
    }));
    let hat=Audio.Make(0.045,((t,u)=>{
      let x=Audio.N(),o=(x-hp);
      (hp=x);
      return (o*Math.exp(((-t)*95)));
    })),open=Audio.Make(0.15,((t,u)=>{
      let x=Audio.N(),o=(x-hp);
      (hp=x);
      return (o*Math.exp(((-t)*22)));
    }));
    let snare=Audio.Make(0.22,((t,u)=>{
      let x=Audio.N();
      (sy+=(((x-sy))*0.62));
      let clap=((t<0.03)?(0.55+(0.45*Math.exp(((-((t%0.01)))*300)))):Math.exp(((-((t-0.03)))*21)));
      return ((sy*clap)+((Audio.Sin((t*195))*Math.exp(((-t)*32)))*0.6));
    }));
    let crash=Audio.Make(1.5,((t,u)=>{
      let x=Audio.N(),o=(x-cy);
      (cy=x);
      return (o*Math.exp(((-t)*3.2)));
    })),knock=Audio.Knock($num(w[15]));
    let since=0;
    let hit=new Int32Array(512);
    for(let s=0;(s<512);s++){
      let i=(s%16),c=(s/16|0),at=Math.imul(s,step);
      let rest=((c===16)||(c===17)),roll=((((c%8)===7)&&(i>=12))||((c===17)&&(i>=8)));
      let v=(rest?0:Audio.Beat(kicks.charCodeAt(i)));
      (hit[s]=((v>0.5)?1:0));
      if((v>0)){
        Audio.AddTo(l[1],at,kick,(0.8*v));
      }
      (v=(roll?(0.3+(0.04*((i%8)))):Audio.Beat(snares.charCodeAt(i))));
      if((v>0)){
        Audio.AddTo(l[1],at,snare,(0.42*v));
      }
      (v=Audio.Beat(hats.charCodeAt(i)));
      if((v>0)){
        Audio.AddTo(l[1],at,hat,(((((i%4)===0)?0.12:0.09))*v));
      }
      if((!rest&&(Audio.Beat(opens.charCodeAt(i))>0))){
        Audio.AddTo(l[1],at,open,0.15);
      }
      Audio.AddTo(l[3],at,hat,(((i%2)===0)?0.09:0.15));
      (v=Audio.Beat(knocks.charCodeAt(i)));
      if((v>0)){
        Audio.AddTo(l[3],at,knock,(0.42*v));
        Audio.AddTo(l[1],at,knock,(0.13*v));
      }
      if(((s===0)||(s===288))){
        Audio.AddTo(l[1],at,crash,0.18);
      }
    }
    (since=Math.imul(step,4));
    for(let i=0;(i<len);i++){
      if((((i%step)===0)&&(hit[(i/step|0)]===1))){
        (since=0);
      }
      (l[0][i]*=(0.45+(0.55*Math.min(1,(since/((step*1.7)))))));
      since++;
    }
    for(let k=0;(k<4);k++){
      let g=Math.max(0.4,Math.min(2.2,(Audio.aim[k]/Math.max(0.001,Audio.Rms(l[k])))));
      let b=l[k];
      for(let i=0;(i<len);i++){
        let x=(b[i]*g),a=Math.abs(x);
        (b[i]=((a<0.8)?x:(Math.sign(x)*((0.8+(0.3*Math.tanh((((a-0.8))/0.3))))))));
      }
    }
    return l;
  }
  static Note(made,kind,midi,steps,step){
    let id=(Math.imul(((Math.imul(kind,128)+midi|0)),64)+steps|0);
    let s;
    if($tryGet(made,id,{get v(){return s;},set v($v){s=$v;}})){
      return s;
    }
    let secs=((Math.imul(steps,step)*0.97)/44100);
    if((kind===2)){
      (secs=Math.max(0.5,secs));
    }
    (s=((kind>=10)?Audio.Low((kind-10|0),Audio.Hz(midi),Math.min(secs,((kind===10)?0.16:2))):Audio.Inst(kind,Audio.Hz(midi),secs)));
    $put(made,id,s);
    return s;
  }
  static KeepTheme(){
    (Audio.theme=[Audio.layers[0],Audio.layers[1],Audio.layers[2],Audio.layers[3]]);
    for(let k=0;(k<4);k++){
      (Audio.aim[k]=Audio.Rms(Audio.layers[k]));
    }
  }
}
class R {
  static places=null;
  static kind=0;
  static cover=null;
  static OpenSky=false;
  static PlacesMs=0;
  static v=null;
  static n=0;
  static pCopy=0;
  static font=0;
  static prog=0;
  static pDown=0;
  static pUp=0;
  static pFinal=0;
  static msFbo=0;
  static msRb=0;
  static sceneFbo=0;
  static sceneTex=0;
  static shotFbo=0;
  static shotTex=0;
  static bFbo=null;
  static bTex=null;
  static bw=null;
  static bh=null;
  static lXf=0;
  static lLn=0;
  static lLp=0;
  static lLc=0;
  static normTex=0;
  static lit=false;
  static BakeMs=0;
  static lights=null;
  static ms=false;
  static wu=0;
  static wv=0;
  static gx=null;
  static gy=null;
  static gw=null;
  static adv=null;
  static cellH=0;
  static rise=0;
  static lFn=0;
  static W=0;
  static H=0;
  static scale=0;
  static ox=0;
  static oy=0;
  static offscreen=false;
  static VS=null;
  static FS=null;
  static VQ=null;
  static FD=null;
  static FU=null;
  static FF=null;
  static FB_SRC=null;
  static FB_GAS=null;
  static skyScroll=0;
  static skyA=null;
  static skyB=null;
  static planet=null;
  static Time=0;
  static pBack=0;
  static pGas=0;
  static backFbo=0;
  static backTex=0;
  static gasFbo=0;
  static gasTex=0;
  static waves=null;
  static waveN=0;
  static page=0;
  static shading=false;
  static SplashW=0;
  static SplashH=0;
  static cx=0;
  static cy=0;
  static zx=0;
  static zy=0;
  static zs=0;
  constructor(){
  }
  static Place(k,scroll,a,b){
    R.Sky(scroll,a,b);
    (R.kind=k);
    (R.OpenSky=((((((k!==1)&&(k!==2))&&(k!==5))&&(k!==10))&&(k!==12))&&(k!==11)));
    (R.cover[2]=0);
    if((k===4)){
      R.Cover(690,360,333);
    }else{
      if((k===7)){
        R.Cover((-170),380,455);
      }else{
        if((k===9)){
          R.Cover(450,400,300);
        }
      }
    }
    if((((k!==0)&&(k!==13))&&(k!==3))){
      for(let i=0;(i<8);(i+=4)){
        (R.planet[(i+1|0)]=(-9999));
        (R.planet[(i+2|0)]=1);
      }
    }
  }
  static Cover(x,y,r){
    (R.cover[0]=x);
    (R.cover[1]=y);
    (R.cover[2]=r);
  }
  static World(slot,x,y,r,type){
    (slot=Math.imul(slot,4));
    (R.planet[slot]=x);
    (R.planet[(slot+1|0)]=y);
    (R.planet[(slot+2|0)]=r);
    (R.planet[(slot+3|0)]=type);
  }
  static MakePlaces(){
    let w=$Stopwatch.StartNew();
    let head=($s(R.FB_SRC.substr(0,R.FB_SRC.indexOf("uniform sampler2D t;")))+"\nconst vec3 SUNDIR=vec3(-.601,-.621,.501);\nfloat fb3(vec2 p){ float a=.5,s=0.; for(int i=0;i<3;i++){ s+=a*ns(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }\nvec2 h2(vec2 i){ return vec2(h(i),h(i+17.3)); }\nmat2 rot(float a){ return mat2(cos(a),sin(a),-sin(a),cos(a)); }\nvec3 starry(vec2 p){ vec2 s0=p-vec2(0.,scroll*.05); float st=pt(s0/7.,.90)*.30+pt(s0/12.+31.,.955)*.62; return mix(vec3(1.,.86,.72),vec3(.78,.88,1.),h(floor(s0/12.+31.)+2.))*st; }\nvec3 gas(vec2 q){ vec2 w=vec2(fb3(q*1.2+3.),fb3(q*1.2+19.))-.44; float n=fbm(q*1.45+w*2.2+7.), k=fbm(q*2.9+w*3.+1.7), f=fbm(q*8.+w*5.+n*2.); return mix(tb.rgb,ta.rgb,smoothstep(.38,.60,k*.6+n*.45))*smoothstep(.34,.68,n*.7+k*.4)*(.10+3.4*f*f*f+.35*k)+tb.rgb*.05; }\nvec3 vor(vec2 p){ vec2 i=floor(p),f=fract(p),b=vec2(0.); float a=9.,c=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)),o=g+.12+.76*h2(i+g)-f; float d=dot(o,o); if(d<a){ c=a; a=d; b=i+g; } else if(d<c) c=d; } return vec3(sqrt(a),sqrt(c)-sqrt(a),h(b+5.1)); }\n");
    let src=[null,"\nvec3 scene(vec2 p){ vec2 q=(p-vec2(0.,scroll*.30))/900.; float n=fbm(q*1.5+4.), land=smoothstep(.40,.42,n);\n vec3 c=mix(vec3(.010,.040,.110)+vec3(.02,.07,.15)*fbm(q*vec2(9.,22.)+vec2(0.,time*.05)), vec3(.050,.040,.070)*(.5+fbm(q*9.)), land); c+=vec3(.05,.10,.14)*exp(-pow((n-.41)*90.,2.));\n float den=land*smoothstep(.40,.58,fbm(q*2.3+19.)); vec3 ds=vor(q*2.1+3.); float park=smoothstep(.02,.07,ds.y); vec2 g=rot(ds.z*3.1)*q*(24.+16.*fract(ds.z*13.)); den*=park*(.55+.45*step(.18,fract(ds.z*29.))); vec2 b=floor(g), f=abs(fract(g)-.5); float street=smoothstep(.425,.475,max(f.x,f.y)), roof=h(b);\n vec2 ls=fract(g)-.5; c+=vec3(.14,.12,.19)*den*(1.-street)*(.25+roof*.9)*(.7+.9*smoothstep(-.42,.42,-ls.x-ls.y)); c+=vec3(1.,.58,.24)*street*den*(.10+.38*ns(g*3.+time*.6)); c+=vec3(1.,.66,.34)*land*(1.-smoothstep(.0,.028,abs(ds.y-.022)))*.42*smoothstep(.36,.5,fbm(q*2.3+19.));\n vec2 a=abs(fract(g/4.)-.5); c+=vec3(1.,.74,.42)*den*.30*smoothstep(.474,.494,max(a.x,a.y));\n vec2 g2=g*5.; c+=mix(vec3(1.,.72,.38),vec3(.55,.85,1.),step(.68,h(floor(g2)+3.)))*step(1.-.26*den*den*(.3+1.4*ns(g*.35+7.)),h(floor(g2)))*smoothstep(.42,.12,length(fract(g2)-.5))*(.35+.9*h(floor(g2)+9.))*(1.-street);\n float fr=smoothstep(.50,.66,fbm(q*2.7+41.))*land, fl=fbm(q*15.+vec2(time*.10,time*.55)); c=mix(c,c*vec3(.6,.35,.3),fr*.6); c+=(vec3(1.25,.36,.05)*(.16+2.4*fl*fl)+vec3(1.,.75,.30)*3.*pow(max(0.,fl-.42),1.5))*fr*(.85+.15*sin(time*6.+n*70.));\n vec2 u=(p-vec2(0.,scroll*.46))/900.; vec2 w=vec2(fb3(u*1.3),fb3(u*1.3+7.))-.44, v=u*1.7+w*1.9+vec2(time*.012,0.); float k=fbm(v), e=fbm(v+vec2(-.05,-.06)), cl=smoothstep(.45,.70,k);\n vec3 cc=mix(tb.rgb*.30,ta.rgb*.80,clamp(.30+(k-e)*5.,0.,1.))+vec3(1.,.32,.06)*fr*.55; return mix(c,cc*(.45+.9*fbm(v*4.5)),cl*.88); }","\nfloat crat(vec2 p, float s){ vec2 i=floor(p),f=fract(p); float r=.10+.22*h(i+s); vec2 o=.5+(h2(i+s*3.)-.5)*(1.-2.7*r); float d=length((f-o)*(1.+.10*(ns(p*3.+s)-.5)))/r, on=step(.34+.075*s,h(i+s+9.))*(.45+.55*h(i+s+12.)); return on*r*((d<1.?-(1.-d*d)*.55:0.)+.34*exp(-(d-1.)*(d-1.)*(d<1.?40.:11.))); }\nfloat hg(vec2 q){ mat2 R=rot(.7); float z=fbm(q*1.8)*.30; z+=crat(q*1.5+.3,1.)/1.5+crat(R*q*3.1,2.)/3.1+crat(q*6.7,3.)/7.2+crat(R*q*14.,4.)/17.+crat(q*29.,5.)/40.; return z+fbm(q*13.)*.022+fb3(q*60.)*.0035; }\nvec3 scene(vec2 p){ vec2 q=(p-vec2(0.,scroll*.30))/900.; float e=.0018, a=hg(q); vec3 N=normalize(vec3(-(hg(q+vec2(e,0.))-a)/e*1.25,-(hg(q+vec2(0.,e))-a)/e*1.25,1.)); float d=max(0.,dot(N,normalize(vec3(-.66,-.56,.40))));\n vec3 alb=mix(vec3(.44,.46,.78),vec3(.92,.62,.48),smoothstep(.36,.58,fbm(q*1.1+30.)))*(.70+.6*fbm(q*7.)); vec3 c=alb*(d*d*.6+d*.4)*vec3(1.05,.93,.80)*.95+alb*tb.rgb*(.24+.14*N.x+.12*N.y)+ta.rgb*.05*fbm(q*2.);\n vec2 g=q*vec2(1.3,.95)+vec2(.15,.4), i=floor(g); vec2 o=.5+(h2(i+2.)-.5)*.5, z=(g-i-o)/vec2(1.3,.95); if(h(i+4.)>.35){ float r=length(z), an=atan(z.y,z.x); float pad=smoothstep(.105,.100,r), pulse=.6+.4*sin(time*2.5-r*70.);\n  c=mix(c,vec3(.035,.045,.06)*(1.+.6*step(.5,fract(an*1.9099))),pad*.92); vec3 gl=vec3(.10,1.,.62); c+=gl*(exp(-pow((r-.100)*420.,2.))+.8*exp(-pow((r-.060)*500.,2.))*step(.35,fract(an*.955+time*.05))+.9*exp(-r*r*3500.))*pulse; c+=gl*.16*exp(-r*r*60.); }\n return c; }","\nvec3 scene(vec2 p){ vec2 q=far(p); vec3 g0=gas(q), c=g0*1.15+starry(p);\n for(int l=0;l<3;l++){ float k=float(l), s=9.5-3.0*k, par=.07+.07*k; vec2 g=(p-vec2(0.,scroll*par))/900.*s+k*37.3, i=floor(g), f=fract(g); float r=.12+.20*h(i+k); if(h(i+7.7)<.46-.04*k) continue; vec2 d=(f-.5-(h2(i+3.)-.5)*(1.-2.7*r))/r; mat2 R=rot(time*(h(i+8.)-.5)*.5+h(i)*6.); vec2 u=R*d*vec2(1.,1.18);\n  float lump=.70+.42*fb3(u*1.15+i*3.7), e=length(d)/lump; if(e<1.04){ vec3 N=vec3(d/lump,sqrt(max(0.,1.-e*e))); vec2 lr=R*SUNDIR.xy; float b=fbm(u*2.6+i*5.), b2=fbm(u*2.6+i*5.+lr*.16); float sh=max(0.,dot(N,SUNDIR)*.95+(b-b2)*2.4);\n   vec3 col=mix(vec3(.34,.23,.15),vec3(.74,.56,.40),b)*sh*1.25+ta.rgb*.05; col=mix(g0*1.1+tb.rgb*.05,col,.34+.26*k); c=mix(c,col,smoothstep(1.04,.97,e)); } }\n float dust=fbm((p-vec2(0.,scroll*.34))/900.*vec2(2.2,1.6)+31.); return c+ta.rgb*.20*smoothstep(.45,.80,dust); }","\nvec3 ring(vec3 c, vec2 d, vec2 e, float front){ float r=length(e), k=smoothstep(1.26,1.31,r)*smoothstep(2.62,2.45,r)*(1.-.92*smoothstep(.035,.015,abs(r-1.93))); if(k<=0.) return c; k*=(.22+.78*ns(vec2(r*34.,1.)))*(.55+.45*ns(vec2(r*140.,4.))); vec2 L=normalize(SUNDIR.xy); float s=-dot(d,L), pr=abs(dot(d,vec2(-L.y,L.x))); float shade=1.-.78*step(0.,s)*smoothstep(1.03,.90,pr);\n vec3 col=mix(vec3(.42,.70,1.),vec3(1.,.86,.90),ns(vec2(r*8.,9.)))*(.78+.35*ns(e*28.)); return mix(c,col*shade*.95,k*.92); }\nvec3 scene(vec2 p){ vec2 q=far(p); vec3 c=gas(q)*.85+starry(p); vec2 d=(p-vec2(690.,360.))/330.; vec2 r=rot(.42)*d; vec2 e=vec2(r.x,r.y/.27); if(r.y<0.) c=ring(c,d,e,0.);\n float l=length(d); if(l<1.35){ vec3 n=vec3(d,sqrt(max(0.,1.-l*l))), u=vec3(rot(.42)*d,n.z); u.xz=rot(time*.012)*u.xz; float w=f3(u*vec3(1.8,5.,1.8)+4.), b=u.y*7.+(w-.5)*2.2, day=max(0.,dot(n,SUNDIR)); vec3 g=mix(vec3(.16,.42,.80),vec3(.72,.92,1.),.5+.5*sin(b*1.7)); g=mix(g,vec3(.20,.85,.86),.55*smoothstep(.4,1.,sin(b*2.9+1.3))); g*=.72+.56*f3(u*vec3(3.,24.,3.)+w*2.);\n  float sh=1.-.55*smoothstep(1.30,1.45,length(vec2(r.x,(r.y+.55*n.z)/.27)))*smoothstep(2.5,2.3,length(vec2(r.x,(r.y+.55*n.z)/.27))); g=g*day*1.35*sh+g*vec3(.020,.045,.11)+vec3(.010,.026,.060)+vec3(.25,.60,1.)*pow(1.-n.z,3.)*max(0.,dot(n,SUNDIR)+.15)*1.1; c+=vec3(.25,.60,1.)*exp(-max(0.,l-1.)*15.)*.22*smoothstep(-.3,.6,dot(d/l,SUNDIR.xy)); c=mix(c,g,smoothstep(1.004,.996,l)); }\n if(r.y>=0.) c=ring(c,d,e,1.); return c; }","\nvec3 scene(vec2 p){ vec2 q=(p-vec2(0.,scroll*.17))/900.; float t=time*.018; vec2 w=vec2(fb3(q*1.3+t),fb3(q*1.3+11.-t))-.44; vec2 v=q*1.7+w*2.4; float n=fbm(v), e=fbm(v+vec2(-.07,-.09)), k=fbm(q*4.2+w*3.4+5.), lit=clamp(.32+(n-e)*4.2,0.,1.);\n vec3 c=mix(tb.rgb*.17,mix(tb.rgb,ta.rgb,smoothstep(.38,.60,n*.7+k*.35))*1.10,lit*smoothstep(.28,.60,n))*(.35+1.35*k); c+=vec3(.10,.85,.90)*.22*smoothstep(.55,.72,fbm(q*2.1+w*2.+40.))*k;\n for(int i=0;i<3;i++){ float fi=float(i), z=time*(.42+.13*fi)+fi*.37, id=floor(z), f=fract(z); if(h(vec2(id,fi+3.))<.42) continue; float on=exp(-f*7.)+.8*exp(-pow((f-.22)*18.,2.))+.35*exp(-pow((f-.40)*20.,2.)); vec2 o=vec2(.08+.84*h(vec2(id,fi)),.02+.62*h(vec2(id,fi+9.))), s=p/900.-o; float r=length(s*vec2(1.,.8));\n  c+=vec3(.55,.62,1.)*on*exp(-r*r*16.)*(.10+2.2*k*k); float x=s.x+(fb3(vec2(p.y/900.*5.+id*7.,fi))-.44)*.34+(ns(vec2(p.y/900.*34.,id))-.5)*.035; float len=smoothstep(.32,.18,abs(s.y)); c+=vec3(.75,.80,1.)*on*len*(.0022/(abs(x)+.0022)*.75+.10*exp(-x*x*900.))*smoothstep(.30,.50,k+.12); }\n return c; }","\nvec3 scene(vec2 p){ vec2 q=(p-vec2(0.,scroll*.24))/900.; float side=abs(p.x/900.-.5)+.62*(fbm(q*1.5+3.)-.44); vec3 c=gas((p-vec2(0.,scroll*.10))/900.)*.62+tb.rgb*.05+starry(p)*.6;\n for(int l=0;l<2;l++){ float k=float(l), s=6.5-2.7*k; vec2 g=(p-vec2(0.,scroll*(.16+.12*k)))/900.*s; g=rot(.5-.9*k)*g*vec2(1.55,.72)+k*21.; vec3 v=vor(g); float d=smoothstep(.20+.10*k,.42+.10*k,side+.16*(v.z-.5)); if(d<=0.) continue;\n  vec2 dir=normalize(vec2(h(vec2(v.z,1.)),h(vec2(v.z,2.)))-.5+.001); float sh=.5+.5*sin(dot(g,dir)*3.1+v.z*30.); vec3 col=mix(mix(tb.rgb,ta.rgb,smoothstep(.25,.75,v.z)),vec3(.35,1.,.95),.45*step(.72,fract(v.z*7.))); float pulse=.75+.25*sin(time*.9+v.z*40.);\n  vec3 f=col*(.05+.62*sh*sh*(.5+v.z*.7))*pulse+col*.30*exp(-v.x*v.x*7.); f+=mix(col,vec3(1.),.55)*exp(-v.y*v.y*900.)*(.25+.75*sh)*.75; f*=.55+.45*k; c=mix(c,f,d*(.80+.15*k)); }\n return c+ta.rgb*.10*smoothstep(.1,.6,side); }","\nvec3 scene(vec2 p){ vec2 q=far(p); vec2 d=(p-vec2(-170.,380.))/450.; float l=length(d); vec3 c=gas(q)*.70+starry(p)*smoothstep(1.,2.2,l); vec2 hd=d/max(l,.001);\n if(l<1.){ float z=sqrt(1.-l*l); vec2 u=d/(z+.55); float t=time*.03; vec2 w=vec2(fb3(u*3.+t),fb3(u*3.+9.-t))-.44; float g=fbm(u*4.2+w*2.2+vec2(t,0.)), f=fbm(u*15.+w*4.-t*2.), sp=smoothstep(.62,.72,fbm(u*2.1+33.)); vec3 s=mix(vec3(.46,.035,.008),vec3(1.12,.36,.035),smoothstep(.28,.60,g))+vec3(1.,.72,.26)*pow(f,2.6)*2.1*smoothstep(.36,.6,g); s*=1.-.75*sp; c=s*(.42+.62*z)*.92+vec3(1.,.28,.05)*pow(1.-z,2.5)*.65; }\n float o=max(0.,l-1.); vec2 hh=hd*2.6; float ray=fbm(hh+vec2(l*1.7-time*.05,l*.7)), fi=fbm(hh*4.+vec2(l*4.-time*.09,3.)); if(l>=1.) c+=vec3(1.1,.34,.06)*exp(-o*3.6)*(.10+2.3*ray*ray)*(.5+.9*fi)*.95+vec3(1.,.50,.16)*exp(-o*26.)*.75;\n for(int i=0;i<4;i++){ float a=-1.05+.68*float(i)+.08*sin(time*.05+float(i)); vec2 b=vec2(cos(a),sin(a)); float r=.10+.10*h(vec2(float(i),2.)); vec2 z=d-b*1.0; float s=length(z*vec2(1.,1.)), n=ns(z*22.+time*.4); c+=vec3(1.2,.42,.10)*exp(-pow((s-r-.018*n)*(70.),2.))*(.5+.8*n)*step(.985,l)*.9; }\n return c; }","\nvec3 scene(vec2 p){ vec2 d=(p-vec2(450.,340.))/900.; float r=length(d)+.0005; vec3 c=gas(far(p))*.75+starry(p); float A=time*.55; vec2 ax=vec2(cos(A),sin(A)*.82); ax/=length(ax); float al=dot(d,ax)/r, cr=abs(d.x*ax.y-d.y*ax.x); float n=fbm(d*9.-ax*sign(al)*time*1.6);\n float w=.012+.085*r; c+=(vec3(.30,.62,1.)*exp(-cr*cr/(w*w))*(.40+.9*n)+vec3(.85,.95,1.)*exp(-cr*cr/(w*w*.09))*.55)*exp(-r*1.25)*smoothstep(.2,.95,abs(al))*.95;\n vec2 b=vec2(dot(d,vec2(.36,-.93)),dot(d,vec2(.93,.36))); float s2=b.y*b.y/(r*r)+.0001, L=log(r/s2)*3.; float ln=exp(-pow((fract(L)-.5)*9.,2.)); c+=ta.rgb*ln*.20*exp(-r*1.9)*smoothstep(.03,.12,r)*(.5+.9*fbm(d*14.));\n for(int i=0;i<3;i++){ float u=fract(time*.16+float(i)/3.); c+=vec3(.40,.65,1.)*exp(-pow((r-u*1.1)*60.,2.))*.20*(1.-u)*(1.-u); } c+=vec3(.45,.70,1.)*(.0035/(r*r+.0018))*.42+vec3(1.)*exp(-r*r*5200.)*1.2; return c; }","\nfloat swirl(float a, float r){ return f3(vec3(cos(a)*1.7,sin(a)*1.7,r*3.6)); }\nvec3 heat(float x){ return mix(mix(vec3(1.35,1.02,.66),vec3(1.20,.46,.09),smoothstep(0.,.35,x)),ta.rgb*.75,smoothstep(.35,1.,x)); }\nvec3 scene(vec2 p){ vec2 C=vec2(450.,400.), d=(p-C)/118.; float r=length(d); vec2 pp=C+d*118.*(1.-1.9/(r*r+.35)); vec3 c=gas(far(pp))*.95*smoothstep(.9,2.6,r)+starry(pp)*smoothstep(1.1,1.5,r); vec2 u=rot(-.20)*d; vec2 e=vec2(u.x,u.y/.21); float er=length(e), a=atan(e.y,e.x);\n float band=smoothstep(1.45,1.75,er)*smoothstep(5.0,2.4,er), x=clamp((er-1.6)/3.2,0.,1.), tx=swirl(a-time*.55,er), dop=1.-.50*cos(a); vec3 disc=heat(x)*(.22+2.6*tx*tx*tx*2.)*dop;\n float h1r=smoothstep(1.02,1.10,r)*smoothstep(2.05,1.20,r); c+=heat(clamp((r-1.05)/1.1,0.,1.))*h1r*(.20+1.9*pow(swirl(atan(u.y,u.x)*1.-time*.4,r*2.),2.))*(1.-.40*u.x/max(r,.01))*.85; if(u.y<0.) c=mix(c,disc,band*.85); c*=smoothstep(.96,1.03,r); c+=vec3(1.2,.90,.62)*exp(-pow((r-1.055)*30.,2.))*.85; if(u.y>=0.) c=mix(c,disc,band*.92);\n return c+ta.rgb*.10*exp(-r*.45); }","\nvec3 scene(vec2 p){ vec2 q=(p-vec2(0.,scroll*.34))/900.; vec2 g=q*4.; float lv=0.; vec2 i=floor(g); for(int k=0;k<3;k++){ if(h(i+lv*31.)>.36+.10*lv){ g*=2.; lv+=1.; i=floor(g); } } vec2 f=fract(g); float px=g.x/max(abs(q.x),.0001)/900.; px=(lv<.5?4.:lv<1.5?8.:lv<2.5?16.:32.)/900.; float tone=h(i+lv*7.+2.), eg=min(min(f.x,1.-f.x),min(f.y,1.-f.y))/px;\n vec3 c=mix(vec3(.040,.036,.075),vec3(.175,.135,.260),tone*tone+.15*lv)*(.55+.8*fb3(q*22.)); c*=.72+.5*smoothstep(1.2,-.2,f.x*.5+f.y*.5); c+=vec3(.16,.14,.26)*smoothstep(4.,1.5,min(f.x,f.y)/px)*step(1.5,eg); c*=mix(.18,1.,smoothstep(.5,2.5,eg));\n if(tone>.72&&lv>.5) c*=.55+.6*step(.5,fract(f.y*6.)); if(tone<.12){ vec2 z=abs(fract(f*5.)-.5); c+=ta.rgb*.42*smoothstep(.40,.37,max(abs(f.x-.5),abs(f.y-.5)))*(.12+.88*smoothstep(.42,.34,max(z.x,z.y)))*(.25+.75*h(floor(f*5.)+i*5.+floor(time*.7+h(i)*9.)))*(.6+.3*sin(time*2.+h(i)*30.)); }\n for(int k=0;k<4;k++){ float s=k<2?-1.:1., o=(k==0||k==3)?.41:.235, x=.5+s*(o+.030*sin(q.y*(2.2+float(k)*.4)+float(k)*2.)), d=abs(q.x-x); float pu=pow(.5+.5*sin(q.y*9.+s*time*3.+float(k)),8.); c*=1.-.65*smoothstep(.020,.012,d); c+=mix(ta.rgb,vec3(.8,1.,.95),.25)*(exp(-d*d*90000.)*(.45+1.0*pu)+exp(-d*d*2200.)*(.10+.22*pu)); }\n vec2 b=q*vec2(1.,1.)*1.0; float by=floor(q.y*1.4), fy=fract(q.y*1.4)-.5; if(h(vec2(by,3.))>.35){ vec2 z=vec2(p.x/900.-.5,fy/1.4); float r=length(z*vec2(1.,1.05)), R0=.155; c=mix(c,vec3(.012,.014,.030),smoothstep(R0,R0-.004,r)*.88); c+=tb.rgb*exp(-pow((r-R0)*230.,2.))*(.5+.5*step(.4,fract(atan(z.y,z.x)*2.546+time*.15)))*.95+tb.rgb*.16*exp(-pow((r-R0)*22.,2.)); }\n return c*.92+pt(q*150.,.975)*tb.rgb*.55; }","\nvec3 scene(vec2 p){ vec2 d=(p-vec2(450.,300.))/900.; d+=.05*vec2(sin(time*.31),cos(time*.23)); float r=length(d)+.002, z=.30/r, a=atan(d.y,d.x)+z*.30+time*.06, zz=z*.75+scroll*.0026; vec3 u=vec3(cos(a),sin(a),0.);\n float n=f3(vec3(u.xy*1.6,zz*1.2)), k=f3(vec3(u.xy*4.2,zz*2.0+9.)), s=f3(vec3(u.xy*13.,zz*.45)); vec3 col=mix(tb.rgb,ta.rgb,smoothstep(.36,.60,n)); col=mix(col,vec3(.20,.90,1.),.55*smoothstep(.54,.68,k)); float fade=smoothstep(.03,.30,r);\n vec3 c=col*(.05+4.6*k*k*k*(.4+n)+1.5*pow(max(0.,s-.32),1.6)*4.)*mix(.75,1.,fade); float rib=exp(-pow((fract(zz*.55+.04*n)-.5)*11.,2.)); c+=mix(ta.rgb,vec3(1.),.35)*rib*(.06+.34*k)*fade; c+=vec3(.62,.80,1.)*(exp(-r*r*70.)*.45+exp(-r*r*620.)*.7); return c*.74; }","\nvec3 scene(vec2 p){ vec2 q=(p-vec2(0.,scroll*.30))/900.; vec2 w=vec2(fb3(q*1.9),fb3(q*1.9+13.))-.44; vec2 v=q*2.0+w*1.5; float a=fbm(v), b=fbm(q*5.2+w*2.2+4.), r1=abs(a-.47), r2=abs(b-.46), rg=fbm(q*13.+w*3.), e=fbm((q+vec2(-.006,-.008))*13.+w*3.);\n float ht=exp(-r1*r1*2600.)+.42*exp(-r2*r2*4200.)*smoothstep(.12,.0,r1), lake=smoothstep(.36,.29,fbm(q*1.35+60.)+.06*(b-.46)); float glow=exp(-r1*r1*130.)*.5+lake*.5; float fl=fbm(q*9.+vec2(time*.05,time*.12)+w*4.); ht=max(ht,lake*(.45+.9*fl)); ht*=.80+.20*sin(time*1.3+a*50.);\n vec3 c=vec3(.085,.050,.080)*(.35+1.5*rg)*(1.+(rg-e)*9.); c+=vec3(.70,.07,.03)*glow*(.35+.7*rg); c=mix(c,mix(vec3(.80,.06,.015),vec3(1.25,.68,.16),clamp(ht*ht*1.05,0.,1.)),clamp(ht*1.25,0.,1.));\n vec2 u=(p-vec2(0.,scroll*.45))/900.; vec2 y=vec2(fb3(u*1.2),fb3(u*1.2+7.))-.44; float k=fbm(u*1.5+y*2.), k2=fbm(u*1.5+y*2.+vec2(-.05,-.05)); return mix(c,mix(tb.rgb*.16,ta.rgb*.55,clamp(.35+(k-k2)*5.,0.,1.))*(.5+.8*fbm(u*6.+y)),smoothstep(.47,.74,k)*.80); }","\nvec3 scene(vec2 p){ vec2 q=far(p); vec2 w=vec2(fb3(q*1.4+2.),fb3(q*1.4+23.))-.44; float n=fbm(q*1.3+w*1.8), f=fbm(q*6.+w*4.), g=fbm(q*20.+w*6.); float up=.5+.5*sin(q.y*1.9+q.x*1.1+w.x*3.); vec3 c=mix(tb.rgb,ta.rgb,smoothstep(.15,.85,up*.7+n*.5-.1))*(.10+.55*smoothstep(.25,.65,n))*(.35+2.1*f*f+.5*g); c+=starry(p);\n vec2 s1=p-vec2(0.,scroll*.10); c+=vec3(.75,.92,1.)*pt(s1/9.+4.,.955)*.9; float D=fbm(vec2(q.x*2.5,q.y*.62)+w*vec2(1.0,.55)+vec2(11.,3.))+.10*(f-.45)+.05*(g-.45), m=smoothstep(.485,.520,D), rim=exp(-pow((D-.492)*34.,2.)); float D2=fbm(vec2((q.x-.02)*2.5,(q.y-.03)*.62)+w*vec2(1.0,.55)+vec2(11.,3.))+.10*(f-.45); float lit=clamp(.4+(D-D2)*9.,0.,1.);\n vec3 dk=mix(vec3(.060,.022,.045),ta.rgb*.34+vec3(.10,.03,.02),lit*(.25+1.2*f))*(.35+1.2*g); c=mix(c,dk,m*.95); c+=mix(ta.rgb,vec3(1.,.90,.70),.45)*rim*(.12+.95*lit)*(.35+.9*g)*.80; vec2 z=vec2(p.x/900.-.62,(p.y-300.)/900.); float r=dot(z,z); return c+vec3(.55,.80,1.)*(.0016/(r+.0022))*.30+vec3(1.,.8,.55)*exp(-r*9.)*.10; }","\nvec3 scene(vec2 p){ vec2 d=(p-vec2(450.,500.))/600.; d=rot(-.35)*d; d.y*=1.22; float r=length(d)+.001, a=atan(d.y,d.x), lr=log(r+.05); float sp=a*2.-lr*5.2-time*.035; vec2 b=rot(-lr*2.6-time*.0175)*d/r; vec2 q=vec2(b.x*1.6+r*3.,b.y*1.6-r*2.); vec2 e=rot(time*-.0175)*d; float n=fbm(e*5.+3.), f=fbm(e*13.+n*2.);\n float arm=pow(.5+.5*cos(sp+(n-.45)*3.2),2.0), dust=pow(.5+.5*cos(sp+1.0+(f-.45)*2.6),5.), fall=exp(-r*1.9); vec3 col=mix(vec3(1.,.72,.45),mix(vec3(.20,.42,1.),vec3(.78,.20,.90),smoothstep(.35,.62,fbm(e*2.6+9.))),smoothstep(.06,.50,r)); vec3 c=vec3(.006,.006,.020)+starry(p)*.8;\n c+=col*arm*fall*(.22+2.6*f*f)*1.05+col*fall*.10; c+=vec3(1.,.28,.62)*arm*fall*pow(max(0.,fbm(e*9.+21.)-.52),1.3)*9.*smoothstep(.1,.3,r); c*=1.-.62*dust*smoothstep(.05,.2,r)*fall*1.6; c+=vec3(1.,.82,.58)*(exp(-r*r*42.)*.70+exp(-r*r*9.)*.16); vec2 s1=e*220.; c+=vec3(.8,.9,1.)*pt(s1,1.-.30*arm*fall)*.55; return c*.80; }"];
    for(let i=1;(i<15);i++){
      (R.places[i]=R.Program(R.VQ,($s(($s(head)+$s(src[i])))+"\nvoid main(){ vec2 p=vec2(uv.x*m.x-m.z,(1.-uv.y)*m.y-m.w); vec3 c=scene(p); c=planet(c,p,pl[1]); c=planet(c,p,pl[0]); gl_FragColor=vec4(max(c,vec3(0.)),1.); }")));
      if((R.Pump!==null)){
        R.Pump();
      }
    }
    (R.PlacesMs=w.ElapsedMilliseconds);
  }
  static Strength(l){
    return (Math.max(l.col.r,Math.max(l.col.g,l.col.b))*l.r);
  }
  static Hash(a,b){
    let v=(Math.sin(((a*127.1)+(b*311.7)))*43758.5453);
    return ((v-Math.floor(v)));
  }
  static Sky(scroll,a,b){
    (R.skyScroll=scroll);
    (R.skyA=a);
    (R.skyB=b);
    for(let i=0;(i<2);i++){
      let pos=((scroll*(((i===0)?0.17:0.08)))+(((i===0)?1480:1100))),span=((i===0)?3400:2300);
      let k=(((pos/span))|0);
      let rad=((i===0)?(250+(130*R.Hash(k,3))):(60+(60*R.Hash(k,4))));
      let x=((k===0)?(((i===0)?830:210)):((i===0)?(((R.Hash(k,1)<0.5)?(20+(90*R.Hash(k,2))):(880-(90*R.Hash(k,2))))):(120+(660*R.Hash(k,5)))));
      (R.planet[Math.imul(i,4)]=x);
      (R.planet[(Math.imul(i,4)+1|0)]=(((pos-(k*span)))-600));
      (R.planet[(Math.imul(i,4)+2|0)]=rad);
      (R.planet[(Math.imul(i,4)+3|0)]=((k===0)?(((i===0)?0.17:0.86)):R.Hash(k,(6+i|0))));
    }
  }
  static BehindPlanet(x,y){
    for(let i=0;(i<8);(i+=4)){
      let dx=(x-R.planet[i]),dy=(y-R.planet[(i+1|0)]),r=(R.planet[(i+2|0)]+1);
      if((((dx*dx)+(dy*dy))<(r*r))){
        return true;
      }
    }
    {
      let dx=(x-R.cover[0]),dy=(y-R.cover[1]);
      if((((dx*dx)+(dy*dy))<(R.cover[2]*R.cover[2]))){
        return true;
      }
    }
    return false;
  }
  static Wave(x,y,r,strength){
    if((R.waveN>=6)){
      return;
    }
    let i=Math.imul(R.waveN++,4);
    (R.waves[i]=x);
    (R.waves[(i+1|0)]=y);
    (R.waves[(i+2|0)]=r);
    (R.waves[(i+3|0)]=strength);
  }
  static Use(t){
    if((R.page!==t)){
      R.Flush();
      (R.page=t);
    }
  }
  static Pic$0(id,frame,x,y,hw,hh,rot,a,b,c,d){
    R.Use(Art.Tex);
    R.Room(6);
    let t=Art.Uv[id][(((frame&2147483647))%Art.Uv[id].length)];
    let ca=Math.cos(rot),sa=Math.sin(rot),ax=(hw*ca),ay=(hw*sa),bx=((-hh)*sa),by=(hh*ca);
    R.V(((x-ax)-bx),((y-ay)-by),t.Left,t.Top,a);
    R.V(((x+ax)-bx),((y+ay)-by),t.Right,t.Top,b);
    R.V(((x+ax)+bx),((y+ay)+by),t.Right,t.Bottom,c);
    R.V(((x-ax)-bx),((y-ay)-by),t.Left,t.Top,a);
    R.V(((x+ax)+bx),((y+ay)+by),t.Right,t.Bottom,c);
    R.V(((x-ax)+bx),((y-ay)+by),t.Left,t.Bottom,d);
  }
  static Pic$1(id,frame,x,y,hw,hh,rot,c){
    R.Pic$0(id,frame,x,y,hw,hh,rot,c,c,c,c);
  }
  static View(sx,sy){
    (R.cx=sx);
    (R.cy=sy);
  }
  static Zoom(x,y,s){
    (R.zx=x);
    (R.zy=y);
    (R.zs=s);
  }
  static V(x,y,u,w,c){
    let i=R.n;
    let q=R.v;
    if((R.zs!==1)){
      (x=(R.zx+(((x-R.zx))*R.zs)));
      (y=(R.zy+(((y-R.zy))*R.zs)));
    }
    (q[i]=x);
    (q[(i+1|0)]=y);
    (q[(i+2|0)]=u);
    (q[(i+3|0)]=w);
    (q[(i+4|0)]=c.r);
    (q[(i+5|0)]=c.g);
    (q[(i+6|0)]=c.b);
    (q[(i+7|0)]=c.a);
    (R.n=(i+8|0));
  }
  static Room(verts){
    if(((R.n+Math.imul(verts,8)|0)>R.v.length)){
      R.Flush();
    }
  }
  static Tri(x1,y1,a,x2,y2,b,x3,y3,c){
    R.Room(3);
    R.V(x1,y1,R.wu,R.wv,a);
    R.V(x2,y2,R.wu,R.wv,b);
    R.V(x3,y3,R.wu,R.wv,c);
  }
  static Quad(x1,y1,x2,y2,x3,y3,x4,y4,a,b){
    R.Room(6);
    R.V(x1,y1,R.wu,R.wv,a);
    R.V(x2,y2,R.wu,R.wv,a);
    R.V(x3,y3,R.wu,R.wv,b);
    R.V(x1,y1,R.wu,R.wv,a);
    R.V(x3,y3,R.wu,R.wv,b);
    R.V(x4,y4,R.wu,R.wv,b);
  }
  static Rect(x,y,w,h,c){
    R.Quad(x,y,(x+w),y,(x+w),(y+h),x,(y+h),c,c);
  }
  static Frame(x,y,w,h,t,c){
    R.Rect(x,y,w,t,c);
    R.Rect(x,((y+h)-t),w,t,c);
    R.Rect(x,(y+t),t,(h-(2*t)),c);
    R.Rect(((x+w)-t),(y+t),t,(h-(2*t)),c);
  }
  static Line$0(x1,y1,x2,y2,w,a,b){
    let dx=(x2-x1),dy=(y2-y1),l=Math.sqrt(((dx*dx)+(dy*dy)));
    if((l<0.001)){
      return;
    }
    if(((a.a===0)&&(b.a===0))){
      R.Lane(x1,y1,x2,y2,(w*2.2),a,b);
      return;
    }
    (dx*=((w*0.5)/l));
    (dy*=((w*0.5)/l));
    R.Quad((x1-dy),(y1+dx),(x1+dy),(y1-dx),(x2+dy),(y2-dx),(x2-dy),(y2+dx),a,b);
  }
  static Lane(x1,y1,x2,y2,w,a,b){
    let dx=(x2-x1),dy=(y2-y1),l=Math.sqrt(((dx*dx)+(dy*dy)));
    if((l<0.001)){
      return;
    }
    (dx*=((w*0.5)/l));
    (dy*=((w*0.5)/l));
    R.Use(Art.Tex);
    R.Room(6);
    let t=Art.Uv[29][0];
    let m=(((t.Top+t.Bottom))/2);
    R.V((x1-dy),(y1+dx),t.Left,m,a);
    R.V((x1+dy),(y1-dx),t.Right,m,a);
    R.V((x2+dy),(y2-dx),t.Right,m,b);
    R.V((x1-dy),(y1+dx),t.Left,m,a);
    R.V((x2+dy),(y2-dx),t.Right,m,b);
    R.V((x2-dy),(y2+dx),t.Left,m,b);
  }
  static Line$1(x1,y1,x2,y2,w,c){
    R.Line$0(x1,y1,x2,y2,w,c,c);
  }
  static Band(p,n,w,wide,c,hot){
    if((n<2)){
      return;
    }
    R.Use(Art.Tex);
    let t=Art.Uv[29][0];
    let m=(((t.Top+t.Bottom))/2),lx=0,ly=0,rx=0,ry=0;
    let last=c[0];
    for(let i=0;(i<n);i++){
      let a=Math.max(0,(i-1|0)),b=Math.min((n-1|0),(i+1|0));
      let dx=(p[Math.imul(b,2)]-p[Math.imul(a,2)]),dy=(p[(Math.imul(b,2)+1|0)]-p[(Math.imul(a,2)+1|0)]),l=(Math.sqrt(((dx*dx)+(dy*dy)))+0.001),h=((w[i]*wide)*0.5);
      (dx*=(h/l));
      (dy*=(h/l));
      let x1=(p[Math.imul(i,2)]-dy),y1=(p[(Math.imul(i,2)+1|0)]+dx),x2=(p[Math.imul(i,2)]+dy),y2=(p[(Math.imul(i,2)+1|0)]-dx);
      let k=c[i].Hot(hot).Add();
      if((i>0)){
        R.Room(6);
        R.V(lx,ly,t.Left,m,last);
        R.V(rx,ry,t.Right,m,last);
        R.V(x2,y2,t.Right,m,k);
        R.V(lx,ly,t.Left,m,last);
        R.V(x2,y2,t.Right,m,k);
        R.V(x1,y1,t.Left,m,k);
      }
      (lx=x1);
      (ly=y1);
      (rx=x2);
      (ry=y2);
      (last=k);
    }
  }
  static Poly(x,y,r,sides,rot,w,c){
    if((((w>0)&&(c.a===0))&&(sides>20))){
      let o=(r+(w*0.9)),m=(r-(w*0.5)),e=Math.max(0,(r-(w*1.9))),s0=((6.283185307179586/sides)),c0=Math.cos(rot),n0=Math.sin(rot);
      let z=new Col().$c0(0,0,0,0);
      if((m<=0)){
        return;
      }
      for(let i=1;(i<=sides);i++){
        let c1=Math.cos((rot+(s0*i))),n1=Math.sin((rot+(s0*i)));
        R.Quad((x+(c0*o)),(y+(n0*o)),(x+(c1*o)),(y+(n1*o)),(x+(c1*m)),(y+(n1*m)),(x+(c0*m)),(y+(n0*m)),z,c);
        R.Quad((x+(c0*m)),(y+(n0*m)),(x+(c1*m)),(y+(n1*m)),(x+(c1*e)),(y+(n1*e)),(x+(c0*e)),(y+(n0*e)),c,z);
        (c0=c1);
        (n0=n1);
      }
      return;
    }
    let st=((6.283185307179586/sides)),pa=rot;
    let ri=((w<=0)?0:Math.max(0,(r-w)));
    let pc=Math.cos(pa),ps=Math.sin(pa);
    for(let i=1;(i<=sides);i++){
      let a=(rot+(st*i)),ca=Math.cos(a),sa=Math.sin(a);
      if((ri<=0)){
        R.Tri(x,y,c,(x+(pc*r)),(y+(ps*r)),c,(x+(ca*r)),(y+(sa*r)),c);
      }else{
        R.Quad((x+(pc*r)),(y+(ps*r)),(x+(ca*r)),(y+(sa*r)),(x+(ca*ri)),(y+(sa*ri)),(x+(pc*ri)),(y+(ps*ri)),c,c);
      }
      (pc=ca);
      (ps=sa);
    }
  }
  static Disc(x,y,r,c){
    R.Poly(x,y,r,((r<5)?10:((r<20)?18:48)),0,0,c);
  }
  static Ring(x,y,r,w,c){
    if((r>0)){
      R.Poly(x,y,r,((r<30)?28:((r<120)?56:96)),0,Math.min(w,r),c);
    }
  }
  static Arc(x,y,r,w,from,sweep,c){
    let seg=Math.max(3,(((Math.abs(sweep)*9))|0));
    for(let i=0;(i<seg);i++){
      let a=(from+((sweep*i)/seg)),b=(from+((sweep*((i+1|0)))/seg));
      let ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      R.Quad((x+(ca*r)),(y+(sa*r)),(x+(cb*r)),(y+(sb*r)),(x+(cb*((r-w)))),(y+(sb*((r-w)))),(x+(ca*((r-w)))),(y+(sa*((r-w)))),c,c);
    }
  }
  static Glow(x,y,r,c){
    R.Pic$1(10,0,x,y,(r*1.12),(r*1.12),0,c);
  }
  static Width(s,size){
    let w=0;
    for(let $i0=0,$a0=s;$i0<$a0.length;$i0++){
      let c=$a0.charCodeAt($i0);
      if(((c<127)&&(c>=32))){
        (w+=R.adv[c]);
      }
    }
    return ((w*size)/150);
  }
}
class Mission {
  constructor(name,place,note,small,mid,rocks,brief,after){
    this.name=null;
    this.place=null;
    this.note=null;
    this.brief=null;
    this.after=null;
    this.small=0;
    this.mid=0;
    this.rocks=0;
    (this.name=name);
    (this.place=place);
    (this.note=note);
    (this.small=small);
    (this.mid=mid);
    (this.rocks=rocks);
    (this.brief=brief);
    (this.after=after);
  }
}
class Scene {
  constructor(kind,a,b){
    this.kind=0;
    this.a=new Col();
    this.b=new Col();
    (this.kind=kind);
    (this.a=Col.Hex(a));
    (this.b=Col.Hex(b));
  }
}
class Progress {
  constructor(){
    this.stars=new Int32Array(15);
    this.lv=new Int32Array(36);
    this.best=new Float64Array(15);
    this.ship=0;
    this.gun=0;
    this.begun=false;
    this.skills=new Int32Array(15);
    this.falls=new Int32Array(15);
  }
  get Spent(){
    let n=0;
    for(let i=0;(i<this.skills.length);i++){
      (n+=Math.imul(this.skills[i],Game.Skills[i].cost));
    }
    return n;
  }
  get Points(){
    return (this.Total-this.Spent|0);
  }
  Reachable(i){
    return (((i%5)===0)||(this.skills[(i-1|0)]>=2));
  }
  CanBuy(i){
    return ((this.Reachable(i)&&(this.skills[i]<Game.Skills[i].top))&&(this.Points>=Game.Skills[i].cost));
  }
  get AnyBuy(){
    for(let i=0;(i<this.skills.length);i++){
      if(this.CanBuy(i)){
        return true;
      }
    }
    return false;
  }
  get Open(){
    for(let i=0;(i<this.stars.length);i++){
      if((this.stars[i]===0)){
        return i;
      }
    }
    return (this.stars.length-1|0);
  }
  get Cleared(){
    let n=0;
    for(let $i0=0,$a0=this.stars;$i0<$a0.length;$i0++){
      let s=$a0[$i0];
      if((s>0)){
        n++;
      }
    }
    return n;
  }
  get Done(){
    for(let $i1=0,$a1=this.stars;$i1<$a1.length;$i1++){
      let s=$a1[$i1];
      if((s===0)){
        return false;
      }
    }
    return true;
  }
  get Total(){
    let n=0;
    for(let $i2=0,$a2=this.stars;$i2<$a2.length;$i2++){
      let s=$a2[$i2];
      (n+=s);
    }
    return n;
  }
  Load(path){
    if(!$File.Exists(path)){
      return;
    }
    for(let $i3=0,$a3=$File.ReadAllLines(path);$i3<$a3.length;$i3++){
      let row=$a3[$i3];
      let c=$split(row,new Uint16Array([32]),true);
      if((c.length<2)){
        continue;
      }
      let v=new Float64Array((c.length-1|0));
      for(let i=0;(i<v.length);i++){
        $tryNum(c[(i+1|0)],{get v(){return v[i];},set v($v){v[i]=$v;}});
        if(((Number.isNaN(v[i])||(v[i]<0))||(v[i]>1000000000000))){
          (v[i]=0);
        }
      }
      if((c[0]==="ship")){
        (this.ship=(Math.min(7,v[0])|0));
        (this.begun=true);
      }else{
        if((c[0]==="gun")){
          (this.gun=(Math.min(5,v[0])|0));
        }else{
          if((c[0]==="stars")){
            for(let i=0;(i<Math.min(v.length,this.stars.length));i++){
              (this.stars[i]=(Math.min(3,v[i])|0));
            }
          }else{
            if((c[0]==="best")){
              for(let i=0;(i<Math.min(v.length,this.best.length));i++){
                (this.best[i]=Math.floor(v[i]));
              }
            }else{
              if((c[0]==="weapons")){
                for(let i=0;(i<Math.min(v.length,this.lv.length));i++){
                  (this.lv[i]=(Math.min(3,v[i])|0));
                }
              }else{
                if((c[0]==="falls")){
                  for(let i=0;(i<Math.min(v.length,this.falls.length));i++){
                    (this.falls[i]=(Math.min(5,v[i])|0));
                  }
                }else{
                  if((c[0]==="skills")){
                    for(let i=0;(i<Math.min(v.length,this.skills.length));i++){
                      (this.skills[i]=(Math.min(Game.Skills[i].top,v[i])|0));
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    let wrong=(this.Points<0);
    for(let i=0;(i<this.skills.length);i++){
      if(((this.skills[i]>0)&&!this.Reachable(i))){
        (wrong=true);
      }
    }
    if(wrong){
      $clear(this.skills,0,this.skills.length);
    }
  }
  Save(path){
    let s=new $StringBuilder(($s(($s(($s(("ship "+(this.ship)))+"\r\ngun "))+(this.gun)))+"\r\nstars"));
    for(let $i4=0,$a4=this.stars;$i4<$a4.length;$i4++){
      let i=$a4[$i4];
      s.Append((" "+(i)));
    }
    s.Append("\r\nbest");
    for(let $i5=0,$a5=this.best;$i5<$a5.length;$i5++){
      let d=$a5[$i5];
      s.Append((" "+$s(String((Math.trunc(d))))));
    }
    s.Append("\r\nweapons");
    for(let $i6=0,$a6=this.lv;$i6<$a6.length;$i6++){
      let i=$a6[$i6];
      s.Append((" "+(i)));
    }
    s.Append("\r\nskills");
    for(let $i7=0,$a7=this.skills;$i7<$a7.length;$i7++){
      let i=$a7[$i7];
      s.Append((" "+(i)));
    }
    s.Append("\r\nfalls");
    for(let $i8=0,$a8=this.falls;$i8<$a8.length;$i8++){
      let i=$a8[$i8];
      s.Append((" "+(i)));
    }
    s.Append("\r\n");
    let tmp=($s(path)+".new");
    $File.WriteAllText(tmp,s.ToString());
    if($File.Exists(path)){
      $File.Delete(path);
    }
    $File.Move(tmp,path);
  }
}
class Dart {
  constructor(){
    this.kind=0;
    this.n=0;
    this.x=0;
    this.y=0;
    this.ang=0;
    this.t=0;
    this.life=0;
    this.r=0;
    this.x0=0;
    this.y0=0;
    this.bite=0;
    this.dead=false;
    this.back=false;
    this.target=null;
    this.hit=[];
  }
}
class Toy {
  constructor(){
    this.kind=0;
    this.n=0;
    this.stage=0;
    this.x=0;
    this.y=0;
    this.vx=0;
    this.vy=0;
    this.ang=0;
    this.t=0;
    this.life=0;
    this.bite=0;
    this.r=0;
    this.ox=0;
    this.oy=0;
    this.dead=false;
    this.target=null;
    this.hit=[];
    this.path=null;
    this.col=new Col();
  }
}
class Fly {
  constructor(){
    this.x=0;
    this.y=0;
    this.vx=0;
    this.vy=0;
    this.cd=0;
    this.target=null;
  }
}
class Fleet {
  static Name=null;
  static Element=null;
  static Ability=null;
  static About=null;
  static Deed=null;
  static Need=null;
  static AllOpen=false;
  static Hp=null;
  static Speed=null;
  static Power=null;
  static Rate=null;
  static Mega=null;
  static Wait=null;
  static Paint=null;
  static Second=null;
  static Bolt=null;
  static Trail=null;
  static Jets=null;
  static Hull=null;
  static Model=null;
  constructor(){
  }
  static Flies(ship,cleared){
    return (Fleet.AllOpen||(cleared>=Fleet.Need[ship]));
  }
  static Pic(ship){
    return ((ship===0)?5:((ship<=4)?((21+ship|0)-1|0):((33+ship|0)-5|0)));
  }
  static Size(ship){
    return 74;
  }
}
class Alien {
  constructor(){
    this.type=0;
    this.wing=0;
    this.path=0;
    this.x=0;
    this.y=0;
    this.sx=0;
    this.sy=0;
    this.t=0;
    this.rot=0;
    this.hp=0;
    this.max=0;
    this.flash=0;
    this.side=0;
    this.orbR=0;
    this.orbA=0;
    this.orbV=0;
    this.turn=0;
    this.offX=0;
    this.offY=0;
    this.diveT=(-1);
    this.dead=false;
    this.ready=false;
    this.carry=false;
    this.tox=0;
    this.toxHit=0;
    this.pullX=0;
    this.pullY=0;
    this.frost=0;
    this.burn=0;
    this.burnHit=0;
    this.chill=0;
    this.cold=0;
    this.mild=false;
  }
}
class Shot {
  constructor(){
    this.x=0;
    this.y=0;
    this.vx=0;
    this.vy=0;
    this.core=false;
    this.dead=false;
    this.hit=null;
  }
}
class Rocket {
  constructor(){
    this.x=0;
    this.y=0;
    this.ang=0;
    this.t=0;
    this.dead=false;
  }
}
class Rock {
  constructor(){
    this.x=0;
    this.y=0;
    this.vx=0;
    this.vy=0;
    this.rot=0;
    this.vr=0;
    this.cell=0;
    this.hp=0;
    this.flash=0;
    this.dead=false;
  }
  get R(){
    return (this.cell*3.6);
  }
}
class Bomb {
  constructor(){
    this.x=0;
    this.y=0;
    this.vx=0;
    this.vy=0;
    this.t=0;
    this.sway=0;
    this.x0=0;
    this.dead=false;
  }
}
class Drop {
  constructor(){
    this.x=0;
    this.y=0;
    this.t=0;
    this.kind=0;
    this.dead=false;
  }
}
class Blast {
  constructor(){
    this.x=0;
    this.y=0;
    this.t=0;
    this.power=0;
    this.col=new Col();
  }
}
class Popup {
  constructor(){
    this.x=0;
    this.y=0;
    this.t=0;
    this.size=0;
    this.text=null;
    this.col=new Col();
  }
}
class Cube {
  constructor(){
    this.x=0;
    this.y=0;
    this.vx=0;
    this.vy=0;
    this.rot=0;
    this.vr=0;
    this.size=0;
    this.life=0;
    this.max=0;
    this.col=new Col();
  }
  $k(){ const o=new Cube(); o.x=this.x; o.y=this.y; o.vx=this.vx; o.vy=this.vy; o.rot=this.rot; o.vr=this.vr; o.size=this.size; o.life=this.life; o.max=this.max; o.col=this.col; return o; }
}
class Spark {
  constructor(){
    this.x=0;
    this.y=0;
    this.vx=0;
    this.vy=0;
    this.life=0;
    this.max=0;
    this.size=0;
    this.col=new Col();
  }
  $k(){ const o=new Spark(); o.x=this.x; o.y=this.y; o.vx=this.vx; o.vy=this.vy; o.life=this.life; o.max=this.max; o.size=this.size; o.col=this.col; return o; }
}
class Seeker {
  constructor(){
    this.x=0;
    this.y=0;
    this.ang=0;
    this.t=0;
    this.target=null;
    this.dead=false;
    this.trail=new Float32Array(56);
    this.n=0;
  }
}
class Narrator_Page {
  constructor(){
    this.sound=null;
    this.start=[];
    this.secs=[];
    this.chars=[];
  }
}
class Pad_St {
  constructor(){
    this.packet=0;
    this.b=0;
    this.lt=0;
    this.rt=0;
    this.lx=0;
    this.ly=0;
    this.rx=0;
    this.ry=0;
  }
  $k(){ const o=new Pad_St(); o.packet=this.packet; o.b=this.b; o.lt=this.lt; o.rt=this.rt; o.lx=this.lx; o.ly=this.ly; o.rx=this.rx; o.ry=this.ry; return o; }
}
class App {
  static Home=null;
  static Soft=null;
  static Panel=null;
  constructor(){
    this.win=null;
    this.g=null;
    this.st=0;
    this.best=0;
    this.sel=0;
    this.stT=0;
    this.fade=0;
    this.clock=0;
    this.wx=0;
    this.wy=0;
    this.pad=false;
    this.full=false;
    this.newBest=false;
    this.noSave=false;
    this.rnd=new $Random();
    this.savePath=$Path.Combine(App.Home,"highscore.txt");
    this.campPath=$Path.Combine(App.Home,"campaign.txt");
    this.ship=0;
    this.page=0;
    this.chars=0;
    this.shipT=1;
    this.doneT=0;
    this.spoken=false;
    this.clip=0;
    this.clipLen=0;
    this.prog=new Progress();
    this.camp=false;
    this.record=false;
    this.mission=0;
    this.starsWon=0;
    this.gained=0;
    this.pickS=0;
    this.shipWon=(-1);
    this.mapX=0;
    this.mapY=0;
    this.boughtT=9;
  }
  Go(s){
    if((((this.st===5)||(this.st===8))||(this.st===9))){
      Audio.Hush();
    }
    (this.st=s);
    (this.stT=0);
    (this.sel=0);
  }
  OpenPage(p){
    (this.page=p);
    this.Cue(p,Game.StoryLength(p));
  }
  Cue(id,len){
    Audio.Hush();
    (this.clip=id);
    (this.clipLen=len);
    (this.chars=0);
    (this.stT=0);
    (this.doneT=0);
    (this.spoken=false);
  }
  Speak(dt){
    let had=(this.chars|0);
    if(((!this.spoken&&(this.chars===0))&&Narrator.Ready(this.clip))){
      (this.spoken=Audio.Say(Narrator.Sound(this.clip)));
    }
    if(this.spoken){
      let said=Audio.SayTime;
      (this.chars=(((said<0)||(this.stT>(Narrator.Length(this.clip)+1)))?this.clipLen:Math.min(this.clipLen,Math.max(this.chars,Narrator.CharsAt(this.clip,said)))));
    }else{
      if((((this.chars>0)||(this.stT>(((this.clip<Game.Story.length)?2.5:1))))||!Narrator.Busy)){
        (this.chars=Math.min(this.clipLen,(this.chars+(dt*34))));
        if((((this.chars|0)/2|0)!==(had/2|0))){
          Audio.Play(12,0.09,2.2,0);
        }
      }
    }
    let quiet=((Audio.SayTime<0)||((this.spoken&&(this.stT>(Narrator.Length(this.clip)+1)))));
    (this.doneT=(((this.chars>=this.clipLen)&&quiet)?(this.doneT+dt):0));
  }
  OpenMap(at){
    (this.camp=true);
    (this.mission=at);
    if(!Fleet.Flies(this.prog.ship,this.prog.Cleared)){
      (this.prog.ship=0);
    }
    (this.ship=this.prog.ship);
    this.Go(7);
  }
  SaveCamp(){
    if(!this.noSave){
      try{
        this.prog.Save(this.campPath);
      }catch($e){
      }
    }
  }
  Brief(m){
    (this.mission=m);
    this.Go(8);
    this.Cue(Narrator.Clip(m,false),Game.Letters(Game.Missions[m].brief));
  }
  Launch(){
    if(!this.camp){
      this.NewGame();
      return;
    }
    (this.g=new Game(this.rnd.Next(),this.prog.ship));
    this.g.StartStage(this.mission,this.prog);
    (this.newBest=false);
    (this.fade=1);
    this.Go(1);
  }
  Fallen(){
    (this.prog.falls[this.mission]=Math.min(5,(this.prog.falls[this.mission]+1|0)));
    this.SaveCamp();
  }
  Cleared(){
    let had=this.prog.Cleared;
    (this.starsWon=this.g.Rating);
    (this.gained=Math.max(0,(this.starsWon-this.prog.stars[this.mission]|0)));
    (this.record=(this.g.score>this.prog.best[this.mission]));
    (this.prog.falls[this.mission]=0);
    (this.prog.stars[this.mission]=Math.max(this.prog.stars[this.mission],this.starsWon));
    (this.prog.best[this.mission]=Math.max(this.prog.best[this.mission],this.g.score));
    this.SaveCamp();
    (this.shipWon=(-1));
    for(let i=0;(i<8);i++){
      if((!Fleet.Flies(i,had)&&Fleet.Flies(i,this.prog.Cleared))){
        (this.shipWon=i);
      }
    }
    this.Go(9);
    this.Cue(Narrator.Clip(this.mission,true),Game.Letters(Game.Missions[this.mission].after));
    Audio.Play(8,0.5,0.8,0);
  }
  NewGame(){
    (this.g=new Game(this.rnd.Next(),this.ship));
    this.g.StartWave(1);
    (this.newBest=false);
    (this.fade=1);
    this.Go(1);
  }
  get Yes(){
    return ((this.K(13)||this.K(32))||Pad.Hit(4096));
  }
  get OnLaunch(){
    return (((Math.abs((this.wx-450))<150)&&(this.wy>968))&&(this.wy<1030));
  }
  SaveBest(){
    if((this.camp||(this.g.score<=this.best))){
      return;
    }
    (this.best=this.g.score);
    (this.newBest=true);
    if(!this.noSave){
      try{
        $File.WriteAllText(this.savePath,String((Math.trunc(this.best))));
      }catch($e){
      }
    }
  }
  K(k){
    return this.win.hit[k];
  }
  D(k){
    return this.win.down[k];
  }
  Update(dt){
    (this.clock+=dt);
    (this.stT+=dt);
    (this.fade=Math.max(0,(this.fade-(dt*2))));
    Pad.Poll();
    if(this.win.moved){
      (this.pad=false);
    }
    if(((Math.abs(Pad.lx)+Math.abs(Pad.ly))>0.3)){
      (this.pad=true);
    }
    (this.wx=(((this.win.mx-R.ox))/R.scale));
    (this.wy=(((this.win.my-R.oy))/R.scale));
    if(this.K(122)){
      this.ToggleFull();
    }
    if(this.K(77)){
      (Audio.Mute=!Audio.Mute);
    }
    if((this.K(187)||this.K(107))){
      (Audio.Volume=Math.min(1,(Audio.Volume+0.1)));
    }
    if((this.K(189)||this.K(109))){
      (Audio.Volume=Math.max(0,(Audio.Volume-0.1)));
    }
    this.Music();
    {
      let t,lastPage,press,from,bay,m0,node,again,tx,ty,ease,k0,dot,twice,x,y,c,p,o;
      switch(this.st){
        case 0:
          t=this.Menu(4);
          if((t===0)){
            (this.camp=true);
            if(this.prog.begun){
              this.OpenMap(this.prog.Open);
            }else{
              this.Go(5);
              this.OpenPage(0);
            }
          }
          if((t===1)){
            (this.camp=false);
            this.Go(6);
          }
          if((t===2)){
            this.ToggleFull();
          }
          if((t===3)){
            this.win.Close();
          }
          break;
        case 5:
          this.Speak(dt);
          if(this.K(27)){
            this.Go(6);
            break;
          }
          lastPage=(this.page===(Game.Story.length-1|0));
          press=((this.stT>0.3)&&((this.Yes||this.win.lhit)));
          if(press){
            Audio.Play(9,0.35,1,0);
          }
          if((press||(this.doneT>((!this.spoken?2.4:(lastPage?1.7:0.4)))))){
            if(lastPage){
              this.Go(6);
            }else{
              this.OpenPage((this.page+1|0));
            }
          }
          break;
        case 6:
          (this.shipT+=dt);
          from=this.ship,bay=Game.BayAt(this.wx,this.wy);
          if((this.K(27)||Pad.Hit(8192))){
            if((this.camp&&this.prog.begun)){
              this.OpenMap(this.mission);
            }else{
              this.Go(0);
            }
            break;
          }
          if(((this.K(65)||this.K(37))||Pad.Hit(4))){
            (this.ship=Math.max(0,(this.ship-1|0)));
          }
          if(((this.K(68)||this.K(39))||Pad.Hit(8))){
            (this.ship=Math.min(7,(this.ship+1|0)));
          }
          for(let i=0;(i<8);i++){
            if((this.K((49+i|0))||this.K((97+i|0)))){
              (this.ship=i);
            }
          }
          if((this.win.lhit&&(bay>=0))){
            (this.ship=bay);
          }
          if((this.ship!==from)){
            (this.shipT=0);
            Audio.Play(12,0.35,1,0);
          }
          if(((this.stT>0.35)&&((this.Yes||((this.win.lhit&&this.OnLaunch)))))){
            if(!Fleet.Flies(this.ship,this.prog.Cleared)){
              Audio.Play(6,0.15,0.6,0);
              break;
            }
            Audio.Play(9,0.4,1,0);
            if(!this.camp){
              this.NewGame();
              break;
            }
            let first=!this.prog.begun;
            (this.prog.ship=this.ship);
            (this.prog.begun=true);
            this.SaveCamp();
            this.OpenMap((first?this.prog.Open:this.mission));
          }
          break;
        case 7:
          m0=this.mission;
          if((this.K(27)||Pad.Hit(8192))){
            this.Go(0);
            break;
          }
          if(((this.K(65)||this.K(37))||Pad.Hit(4))){
            (this.mission=Game.NodeToward(this.mission,(-1),0));
          }
          if(((this.K(68)||this.K(39))||Pad.Hit(8))){
            (this.mission=Game.NodeToward(this.mission,1,0));
          }
          if(((this.K(87)||this.K(38))||Pad.Hit(1))){
            (this.mission=Game.NodeToward(this.mission,0,(-1)));
          }
          if(((this.K(83)||this.K(40))||Pad.Hit(2))){
            (this.mission=Game.NodeToward(this.mission,0,1));
          }
          node=Game.NodeAt(this.wx,this.wy);
          again=((this.win.lhit&&(node===this.mission))&&(node===m0));
          if((this.win.lhit&&(node>=0))){
            (this.mission=node);
          }
          if((this.mission!==m0)){
            Audio.Play(12,0.35,1,0);
          }
          tx=(Game.NodeX(this.mission)+54),ty=(Game.NodeY(this.mission)-34),ease=Math.min(1,(dt*7));
          (this.mapX+=(((tx-this.mapX))*ease));
          (this.mapY+=(((ty-this.mapY))*ease));
          if((this.stT<0.3)){
            break;
          }
          if(((this.K(84)||Pad.Hit(16384))||((this.win.lhit&&Game.OnTree(this.wx,this.wy))))){
            Audio.Play(9,0.35,1,0);
            this.Go(11);
            (this.boughtT=9);
            break;
          }
          if(((this.K(67)||Pad.Hit(32768))||((this.win.lhit&&Game.OnSwap(this.wx,this.wy))))){
            Audio.Play(9,0.35,1,0);
            this.Go(6);
            break;
          }
          if(((this.Yes||again)||((this.win.lhit&&Game.OnGo(this.wx,this.wy))))){
            if((this.mission<=this.prog.Open)){
              Audio.Play(9,0.4,1,0);
              this.Brief(this.mission);
            }else{
              Audio.Play(6,0.15,0.6,0);
            }
          }
          break;
        case 8:
          this.Speak(dt);
          if((this.K(27)||Pad.Hit(8192))){
            this.OpenMap(this.mission);
            break;
          }
          if(((((this.stT>0.35)&&((this.Yes||this.win.lhit))))||(this.doneT>((this.spoken?1.3:2.4))))){
            Audio.Play(9,0.4,1,0);
            this.Launch();
          }
          break;
        case 9:
          this.Speak(dt);
          if(((this.stT>0.9)&&(((this.Yes||this.K(27))||((this.win.lhit&&this.OnLaunch)))))){
            Audio.Play(9,0.4,1,0);
            if((this.mission===14)){
              this.Go(10);
            }else{
              if((this.prog.Open>this.mission)){
                this.mission++;
              }
              if(this.prog.AnyBuy){
                this.Go(11);
                (this.boughtT=9);
              }else{
                this.OpenMap(this.mission);
              }
            }
          }
          break;
        case 11:
          (this.boughtT+=dt);
          k0=this.pickS;
          if((((this.K(27)||this.K(84))||Pad.Hit(8192))||((((this.stT>0.3)&&this.win.lhit)&&Game.OnDone(this.wx,this.wy))))){
            Audio.Play(9,0.35,1,0);
            this.OpenMap(this.mission);
            break;
          }
          if(((((this.K(65)||this.K(37))||Pad.Hit(4)))&&(this.pickS>=5))){
            (this.pickS-=5);
          }
          if(((((this.K(68)||this.K(39))||Pad.Hit(8)))&&(this.pickS<10))){
            (this.pickS+=5);
          }
          if(((((this.K(87)||this.K(38))||Pad.Hit(1)))&&((this.pickS%5)>0))){
            this.pickS--;
          }
          if(((((this.K(83)||this.K(40))||Pad.Hit(2)))&&((this.pickS%5)<4))){
            this.pickS++;
          }
          dot=Game.SkillAt(this.wx,this.wy);
          twice=((this.win.lhit&&(dot===this.pickS))&&(dot===k0));
          if((this.win.lhit&&(dot>=0))){
            (this.pickS=dot);
          }
          if((this.pickS!==k0)){
            (this.boughtT=9);
            Audio.Play(12,0.35,1,0);
          }
          if((this.stT<0.4)){
            break;
          }
          if(((((this.K(82)||Pad.Hit(32768))||((this.win.lhit&&Game.OnReset(this.wx,this.wy)))))&&(this.prog.Spent>0))){
            $clear(this.prog.skills,0,this.prog.skills.length);
            this.SaveCamp();
            (this.boughtT=9);
            Audio.Play(4,0.3,0.7,0);
            break;
          }
          if(((this.Yes||twice)||((this.win.lhit&&Game.OnBuy(this.wx,this.wy))))){
            if(this.prog.CanBuy(this.pickS)){
              this.prog.skills[this.pickS]++;
              this.SaveCamp();
              (this.boughtT=0);
              Audio.Play(5,0.5,(0.9+(0.1*this.prog.skills[this.pickS])),0);
            }else{
              Audio.Play(6,0.15,0.6,0);
            }
          }
          break;
        case 10:
          if(((this.stT>2)&&(((this.Yes||this.win.lhit)||this.K(27))))){
            Audio.Play(9,0.4,1,0);
            this.OpenMap(this.mission);
          }
          break;
        case 1:
          if((((this.win.lost||this.K(27))||this.K(80))||Pad.Hit(16))){
            this.Go(2);
            break;
          }
          x=0;
          if((this.D(65)||this.D(37))){
            x--;
          }
          if((this.D(68)||this.D(39))){
            x++;
          }
          if((x===0)){
            (x=Pad.lx);
          }
          if((x===0)){
            (x=(Pad.Down(4)?(-1):(Pad.Down(8)?1:0)));
          }
          y=0;
          if((this.D(87)||this.D(38))){
            y--;
          }
          if((this.D(83)||this.D(40))){
            y++;
          }
          if((y===0)){
            (y=Pad.ly);
          }
          if((y===0)){
            (y=(Pad.Down(1)?(-1):(Pad.Down(2)?1:0)));
          }
          (this.g.inY=y);
          (this.g.inX=x);
          (this.g.fire=((this.stT>0.25)&&((((this.D(32)||this.win.lmb)||Pad.rt)||Pad.Down(4096)))));
          if((((this.K(16)||this.K(69))||this.win.rhit)||Pad.Hit(24576))){
            this.g.Mega();
          }
          App.Steps(this.g,(dt*1.2));
          if(this.g.won){
            this.Cleared();
            break;
          }
          if((this.g.offer!==null)){
            this.Go(4);
            (this.sel=(this.g.offer.length/2|0));
          }else{
            if((this.g.over&&(this.g.overT>2.6))){
              this.SaveBest();
              if(this.camp){
                this.Fallen();
              }
              this.Go(3);
            }
          }
          break;
        case 4:
          c=this.Cards();
          if((c<0)){
            break;
          }
          Audio.Play(9,0.35,1,0);
          this.g.Choose(c);
          if((this.g.offer!==null)){
            (this.stT=0);
            (this.sel=(this.g.offer.length/2|0));
          }else{
            this.Go(1);
          }
          break;
        case 2:
          if(((this.K(27)||this.K(80))||Pad.Hit(16))){
            this.Go(1);
            break;
          }
          p=this.Menu(3);
          if((p===0)){
            this.Go(1);
          }
          if((p===1)){
            this.SaveBest();
            this.Launch();
          }
          if((p===2)){
            this.SaveBest();
            if(this.camp){
              this.OpenMap(this.mission);
            }else{
              this.Go(0);
            }
          }
          break;
        case 3:
          App.Steps(this.g,(dt*1.2));
          o=this.Menu(3);
          if((o===0)){
            this.Launch();
          }
          if((o===1)){
            if(this.camp){
              this.OpenMap(this.mission);
            }else{
              this.Go(6);
            }
          }
          if((o===2)){
            this.Go(0);
          }
          break;
      }
    }
  }
  Cards(){
    let n=this.g.offer.length,was=this.sel,over=this.g.CardAt(this.wx,this.wy);
    if(((this.K(65)||this.K(37))||Pad.Hit(4))){
      (this.sel=Math.max(0,(this.sel-1|0)));
    }
    if(((this.K(68)||this.K(39))||Pad.Hit(8))){
      (this.sel=Math.min((n-1|0),(this.sel+1|0)));
    }
    if((this.win.moved&&(over>=0))){
      (this.sel=over);
    }
    if((this.sel!==was)){
      Audio.Play(12,0.3,1,0);
    }
    if((this.stT<0.45)){
      return (-1);
    }
    for(let i=0;(i<n);i++){
      if((this.K((49+i|0))||this.K((97+i|0)))){
        return i;
      }
    }
    if((this.win.lhit&&(over>=0))){
      return over;
    }
    return (((this.K(13)||this.K(32))||Pad.Hit(4096))?this.sel:(-1));
  }
  static Steps(q,dt){
    let n=Math.max(1,(Math.ceil((dt*125))|0));
    for(let i=0;(i<n);i++){
      q.Step((dt/n));
    }
  }
  get Track(){
    return (((this.st===8)||(this.st===9))?(this.mission+1|0):(((((((this.st===1)||(this.st===2))||(this.st===4))||(this.st===3)))&&(this.g!==null))?(this.g.scene+1|0):0));
  }
  Music(){
    let L=Audio.LayerTarget;
    (Audio.Song=this.Track);
    let play=(((this.st===1)||(this.st===2))||(this.st===4));
    let w=((this.g===null)?0:this.g.wave);
    let boss=(play&&this.g.boss);
    (L[0]=(play?0.75:0.65));
    (L[1]=(play?0.75:0.45));
    (L[2]=(play?0.75:0.6));
    (L[3]=((boss||((play&&(w>=3))))?0.85:((this.st===10)?0.7:0)));
    if(((this.st===8)||(this.st===9))){
      (L[0]=0.4);
      (L[1]=0.25);
      (L[2]=0.3);
    }
    (Audio.SceneOn=(this.st===5));
    if((this.st===5)){
      (L[0]=0.22);
      (L[1]=(L[2]=0));
    }
    (Audio.Muffle=((this.st===2)||(this.st===3)));
    if((!play||boss)){
      (Audio.Tempo=(boss?1.08:1));
    }
  }
  get MenuY(){
    return ((this.st===0)?662:((this.st===3)?720:520));
  }
  Menu(n){
    let was=this.sel;
    if(((this.K(87)||this.K(38))||Pad.Hit(1))){
      (this.sel=((((this.sel+n|0)-1|0))%n));
    }
    if(((this.K(83)||this.K(40))||Pad.Hit(2))){
      (this.sel=(((this.sel+1|0))%n));
    }
    let over=(-1);
    for(let i=0;(i<n);i++){
      if((((Math.abs((this.wx-450))<180)&&(this.wy>(this.MenuY+Math.imul(i,62))))&&(this.wy<((this.MenuY+Math.imul(i,62))+54)))){
        (over=i);
      }
    }
    if((this.win.moved&&(over>=0))){
      (this.sel=over);
    }
    if((this.sel!==was)){
      Audio.Play(12,0.3,1,0);
    }
    if((this.stT<(((this.st===3)?0.9:0.35)))){
      return (-1);
    }
    if((((((this.win.lhit&&(over>=0)))||this.K(13))||this.K(32))||Pad.Hit(4096))){
      if((this.win.lhit&&(over>=0))){
        (this.sel=over);
      }
      Audio.Play(9,0.35,1,0);
      return this.sel;
    }
    return (-1);
  }
  DrawMenu(items){
    for(let i=0;(i<items.length);i++){
      let y=(this.MenuY+Math.imul(i,62));
      let on=(i===this.sel);
      let l=270,r=(l+360);
      let a=(on?Game.Amber.Hot(1.1):Col.Mix(App.Panel,Game.MenuLight,0.16).A(0.9)),b=(on?Col.Mix(Game.Amber,Game.MenuWarm,0.45):App.Panel.A(0.88));
      R.Quad(l,y,r,y,r,(y+54),l,(y+54),a,b);
      R.Rect(l,y,360,1.5,((on?Game.Cream:Game.MenuLight)).A((on?0.75:0.3)));
      R.Text(items[i],450,(y+11),27,(on?Game.Ink:Game.Cream),0);
    }
  }
  Draw(){
    let title=(this.st===0),front=(((((((title||(this.st===5))||(this.st===6))||(this.st===7))||(this.st===8))||(this.st===9))||(this.st===10))||(this.st===11));
    let s=(((front||(this.st===2))||(this.st===4))?0:((this.g.shake*this.g.shake)*15));
    (R.Time=((front||(this.st===2))?this.clock:this.g.time));
    if(title){
      Game.TitleBackdrop(this.clock);
    }else{
      if((this.st===5)){
        Game.StoryBackdrop(this.clock);
      }else{
        if((this.st===6)){
          Game.HangarBackdrop(this.clock);
        }else{
          if((this.st===7)){
            Game.MapBackdrop(this.clock);
          }else{
            if((this.st===11)){
              Game.SkillBackdrop(this.clock);
            }else{
              if(((this.st===8)||(this.st===9))){
                Game.Paint(this.mission,(this.clock*200));
              }else{
                if((this.st===10)){
                  Game.EndBackdrop(this.clock);
                }else{
                  this.g.Backdrop();
                }
              }
            }
          }
        }
      }
    }
    R.BeginWorld((Math.sin((this.clock*91))*s),(Math.sin(((this.clock*113)+1))*s));
    if(title){
      Game.Title(this.clock,this.wx,this.wy);
    }else{
      if((this.st===5)){
        Game.StoryScene(this.page,this.clock,this.stT);
      }else{
        if((this.st===6)){
          Game.Hangar(this.ship,this.clock,this.shipT,this.prog.Cleared);
        }else{
          if((this.st===7)){
            Game.MapScene(this.prog,this.mission,this.clock,this.mapX,this.mapY);
          }else{
            if((this.st===11)){
              Game.SkillScene(this.prog,this.pickS,this.clock,this.boughtT);
            }else{
              if(((this.st===8)||(this.st===9))){
                Game.BriefScene(this.mission,this.prog,this.clock,this.stT,(this.st===9));
              }else{
                if((this.st===10)){
                  Game.EndScene(this.prog,this.clock,this.stT);
                }else{
                  this.g.Draw();
                }
              }
            }
          }
        }
      }
    }
    R.EndWorld((front?0:(this.g.aberr*0.014)),(front?0:this.g.hurtFx),((this.st===1)?(this.fade*0.8):(front?0:Math.min(0.86,(this.stT*5)))));
    let cream=Game.Cream,amber=Game.Amber;
    let side=(R.ox/R.scale);
    if((side>2)){
      for(let $i0=0,$a0=new Float32Array([(-side),900]);$i0<$a0.length;$i0++){
        let sx=$a0[$i0];
        R.Rect(sx,(-20),side,1240,Game.Ink.A(0.62));
        R.Rect(((sx<0)?(-2):900),(-20),2,1240,App.Soft.A(0.25));
      }
    }
    if(title){
      if((this.best>0)){
        R.Text(("Endless best "+$s($fmt((Math.trunc(this.best)),"N0"))),450,620,24,Game.Mint,0);
      }
      this.DrawMenu([(this.prog.begun?"Continue campaign":"Campaign"),"Endless mode",(this.full?"Windowed":"Fullscreen"),"Quit"]);
      R.Text("WASD or arrow keys to fly     Space to fire     Shift for the mega laser",450,924,22,cream,0);
      R.Text("Mouse buttons work too: left fires, right is the mega laser",450,954,20,cream,0);
      R.Text("Esc pause     M mute     - and + volume     F11 fullscreen     Xbox controllers work too",450,983,17,App.Soft,0);
    }else{
      if((this.st===5)){
        Game.StoryText(this.page,(this.chars|0),this.clock,(this.spoken?Audio.SayLevel:(-1)),(Audio.SayTime<0));
      }else{
        if((this.st===6)){
          Game.HangarText(this.ship,this.OnLaunch,this.prog.Cleared);
        }else{
          if((this.st===7)){
            Game.MapText(this.prog,this.mission,this.clock,Game.OnGo(this.wx,this.wy),Game.OnSwap(this.wx,this.wy),Game.OnTree(this.wx,this.wy));
          }else{
            if((this.st===11)){
              Game.SkillText(this.prog,this.pickS,Game.OnBuy(this.wx,this.wy),Game.OnReset(this.wx,this.wy),Game.OnDone(this.wx,this.wy));
            }else{
              if((this.st===10)){
                Game.EndText(this.prog,this.stT);
              }else{
                if((this.st===8)){
                  Game.BriefText(this.mission,(this.chars|0),this.clock,(this.spoken?Audio.SayLevel:(-1)),(Audio.SayTime<0));
                }else{
                  if((this.st===9)){
                    Game.ClearText(this.mission,this.g,this.starsWon,this.gained,this.shipWon,this.record,(this.chars|0),this.clock,this.stT,(this.spoken?Audio.SayLevel:(-1)),this.OnLaunch);
                  }else{
                    if(((this.st===2)||(this.st===4))){
                      let keep=this.g.banner;
                      (this.g.banner=0);
                      this.g.Hud(this.best);
                      (this.g.banner=keep);
                    }else{
                      this.g.Hud(this.best);
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    if((this.st===2)){
      R.Text("PAUSED",450,360,96,cream,0);
      this.DrawMenu(["Resume",(this.camp?"Restart mission":"Restart"),(this.camp?"Back to the map":"Quit to title")]);
      R.Text(($s(("Sound "+$s(((Audio.Mute?"off":((($round((Audio.Volume*100))|0))+"%"))))))+"     - and + change volume     M mute"),450,740,22,App.Soft,0);
    }
    if((this.st===4)){
      this.g.DrawOffer(this.sel,this.stT);
    }
    if((this.st===3)){
      R.Text((this.newBest?"NEW BEST":(this.camp?"MISSION FAILED":this.g.overWhy.toUpperCase())),450,250,84,(this.newBest?Game.Mint:cream),0);
      R.Text($fmt((Math.trunc(this.g.score)),"N0"),450,370,130,amber,0);
      R.Text(($s(($s(($s(((this.camp?($s(($s(("Fell in wave "+(((this.g.leg+1|0)))))+" of "))+(this.g.legs)):("Reached wave "+(this.g.wave)))))+"     "))+(this.g.kills)))+" aliens destroyed"),450,560,28,App.Soft,0);
      R.Text(("Longest streak "+(this.g.bestCombo)),450,600,28,App.Soft,0);
      if(this.camp){
        R.Text("Your ship is a little stronger next time",450,650,24,Game.Mint,0);
      }
      this.DrawMenu([(this.camp?"Try again":"Play again"),(this.camp?"Back to the map":"Change ship"),"Quit to title"]);
    }
    if(((!this.pad&&!R.offscreen)&&(this.st!==1))){
      R.Tri(this.wx,this.wy,cream,this.wx,(this.wy+25),cream,(this.wx+18),(this.wy+18),cream);
    }
    R.Flush();
  }
}
class Col {
  constructor(){
    this.r=0;
    this.g=0;
    this.b=0;
    this.a=0;
  }
  $c0(r,g,b,a){
    (this.r=r);
    (this.g=g);
    (this.b=b);
    (this.a=a);
    return this;
  }
  $k(){ const o=new Col(); o.r=this.r; o.g=this.g; o.b=this.b; o.a=this.a; return o; }
  static Hex(h){
    return new Col().$c0((((((h>>16))&255))/255),(((((h>>8))&255))/255),(((h&255))/255),1);
  }
  A(k){
    return new Col().$c0((this.r*k),(this.g*k),(this.b*k),(this.a*k));
  }
  Add(){
    return new Col().$c0(this.r,this.g,this.b,0);
  }
  Hot(k){
    return new Col().$c0((this.r*k),(this.g*k),(this.b*k),this.a);
  }
  static Mix(x,y,t){
    return new Col().$c0((x.r+(((y.r-x.r))*t)),(x.g+(((y.g-x.g))*t)),(x.b+(((y.b-x.b))*t)),(x.a+(((y.a-x.a))*t)));
  }
}
class GL_PFD {
  constructor(){
    this.size=0;
    this.version=0;
    this.flags=0;
    this.type=0;
    this.colorBits=0;
    this.rb=0;
    this.rs=0;
    this.gb=0;
    this.gs=0;
    this.bb=0;
    this.bs=0;
    this.ab=0;
    this.ash=0;
    this.accum=0;
    this.ar=0;
    this.ag=0;
    this.abl=0;
    this.aa=0;
    this.depth=0;
    this.stencil=0;
    this.aux=0;
    this.layer=0;
    this.reserved=0;
    this.layerMask=0;
    this.visibleMask=0;
    this.damageMask=0;
  }
  $k(){ const o=new GL_PFD(); o.size=this.size; o.version=this.version; o.flags=this.flags; o.type=this.type; o.colorBits=this.colorBits; o.rb=this.rb; o.rs=this.rs; o.gb=this.gb; o.gs=this.gs; o.bb=this.bb; o.bs=this.bs; o.ab=this.ab; o.ash=this.ash; o.accum=this.accum; o.ar=this.ar; o.ag=this.ag; o.abl=this.abl; o.aa=this.aa; o.depth=this.depth; o.stencil=this.stencil; o.aux=this.aux; o.layer=this.layer; o.reserved=this.reserved; o.layerMask=this.layerMask; o.visibleMask=this.visibleMask; o.damageMask=this.damageMask; return o; }
}
class Skill {
  constructor(name,top,cost,what,each){
    this.name=null;
    this.what=null;
    this.each=null;
    this.top=0;
    this.cost=0;
    (this.name=name);
    (this.top=top);
    (this.cost=cost);
    (this.what=what);
    (this.each=each);
  }
}
class Sprite {
  constructor(f){
    this.w=0;
    this.h=0;
    this.frames=null;
    (this.h=f[0].length);
    (this.w=f[0][0].length);
    (this.frames=new Array(f.length).fill(null));
    for(let k=0;(k<f.length);k++){
      (this.frames[k]=new Uint8Array(Math.imul(this.w,this.h)));
      for(let y=0;(y<this.h);y++){
        for(let x=0;(x<this.w);x++){
          let c=f[k][y].charCodeAt(x);
          (this.frames[k][(Math.imul(y,this.w)+x|0)]=((((c===35)?1:((c===111)?2:((c===43)?3:0))))&255));
        }
      }
    }
  }
}
class Light {
  constructor(){
    this.x=0;
    this.y=0;
    this.r=0;
    this.col=new Col();
  }
  $k(){ const o=new Light(); o.x=this.x; o.y=this.y; o.r=this.r; o.col=this.col; return o; }
}
class Voxels {
  static Lights=null;
  static Queen=null;
  static Wasp=null;
  static Fly=null;
  static Rock=null;
  static Ray=null;
  static Jelly=null;
  static Saucer=null;
  static Ship=null;
  static Boss=null;
  constructor(){
  }
  static AddLight(x,y,r,c){
    Voxels.Lights.push(Object.assign(new Light(),{x:x,y:y,r:r,col:c}));
  }
  static Lit(x,y){
    let s=new Col().$c0(0,0,0,0);
    for(let i=0;(i<Voxels.Lights.length);i++){
      let l=Voxels.Lights[i];
      let dx=(x-l.x),dy=(y-l.y),q=((dx*dx)+(dy*dy));
      if((q>(l.r*l.r))){
        continue;
      }
      let k=(1-(Math.sqrt(q)/l.r));
      (k*=k);
      (s.r+=(l.col.r*k));
      (s.g+=(l.col.g*k));
      (s.b+=(l.col.b*k));
    }
    return s.$k();
  }
  static Mirror(half){
    for(let i=0;(i<half.length);i++){
      let c=$chars(half[i].substr(0,(half[i].length-1|0)));
      c.reverse();
      (half[i]+=$s($str(c)));
    }
    return half;
  }
}
function $statics(){
  Game.Venom=Col.Hex(10275146);
  Game.Void=Col.Hex(9204950);
  Game.Volt=Col.Hex(10669311);
  Game.Edge=Col.Hex(10149080);
  Game.Flame=Col.Hex(16742948);
  Game.Sectors=["NEW HAVEN","THE SHATTERED BELT","THE STORM NEBULA","THE DEAD STARS","THE ARMADA"];
  Game.Guides=["Captain Reyes","Juno","Doctor Lin","Atlas","Maya"];
  Game.GuideCol=[Col.Hex(16753756),Col.Hex(16765514),Col.Hex(7333119),Col.Hex(11836671),Col.Hex(16744358)];
  Game.Missions=[new Mission("BURNING SKIES","Above New Haven at night","",2,1,0,Game.T(["Pilot, this is Captain Reyes.","Their raiders are burning the city.","Clear the sky so we can get people out!"]),Game.T(["The shelters are safe.","You just saved thousands of lives."])),new Mission("MOONFALL","The colony's moon","Watch out for falling rocks",2,4,1,Game.T(["They have a landing base on our moon.","More ships launch every minute.","Hit them before they reach the colony!"]),Game.T(["The moon is ours again.","But something big is coming."])),new Mission("BREAK THE SIEGE","High orbit over New Haven","",2,1,0.6,Game.T(["A mothership is right above us!","Its beam broke our shields.","Bring it down, pilot. Bring it down!"]),Game.T(["It's falling! New Haven is free!","But they took our people. Follow them."])),new Mission("ROCK GARDEN","The asteroid belt","Mind the rocks",4,1,3.4,Game.T(["Hey, hotshot. I'm Juno. I fly salvage.","Your people went through this belt.","Mind the rocks. They bite."]),Game.T(["Nice flying! I've seen worse.","I found a trail. Follow me."])),new Mission("SHIP GRAVEYARD","Where lost fleets drift","",2,3,1.4,Game.T(["Every ship here fought them and lost.","The raiders strip the wrecks for parts.","Let's not join the collection."]),Game.T(["I pulled a map from an old wreck.","They have a gate, past the ice giant."])),new Mission("THE ICE GIANT","The frozen rings","",4,3,1.2,Game.T(["There it is. The ice giant.","And a mothership guarding the rings.","Big target. You can't miss!"]),Game.T(["Boom! Did you see that?","The nebula is open. Good luck out there!"])),new Mission("INTO THE STORM","Inside the thunderheads","",2,1,0,Game.T(["This is Doctor Lin, at Storm Station.","Their ships hide inside the lightning.","I will guide you through."]),Game.T(["Your ship survived. Remarkable.","My sensors hear voices. Human voices."])),new Mission("CRYSTAL REEF","The living crystals","",4,1,0.5,Game.T(["These crystals are full of energy.","The aliens harvest them for weapons.","Stop the harvest, pilot."]),Game.T(["The reef is glowing again. Beautiful.","Now I can trace the prison ships."])),new Mission("CRADLE OF STARS","Where stars are born","",2,3,0.6,Game.T(["New stars are being born here.","Their mothership is feeding on them.","Destroy it, before the light goes out!"]),Game.T(["The stars are safe. Thank you.","The prison ships went to the dead stars."])),new Mission("RED GIANT","Beside a dying sun","",4,3,0.5,Game.T(["I am Atlas, guardian of this star.","My builders fought them, long ago.","Stay clear of the fire. Fight well."]),Game.T(["You fight like my builders did.","Continue. I will light your way."])),new Mission("THE PULSAR","The lighthouse of the dead","",2,1,0.8,Game.T(["This dead star never stops spinning.","Its beams have blinded their sensors.","Strike now, while they cannot see."]),Game.T(["Their patrol is gone.","Only the black hole remains."])),new Mission("EDGE OF DARKNESS","At the black hole","",4,1,1.2,Game.T(["Nothing returns from the black hole.","Their flagship hides at its edge.","Send it into the dark."]),Game.T(["It is done. The way is open.","Bring your people home, pilot."])),new Mission("THE SHIPYARD","Where the armada is built","",2,3,0,Game.T(["Pilot? It's me, from New Haven!","I'm alive! They took us to their shipyard!","I opened the doors. Please, hurry!"]),Game.T(["You came! You really came!","The others are beyond the gate."])),new Mission("THE GATE","Between the stars","",4,3,0.8,Game.T(["This tunnel leads to their throne ship.","Everyone they took is on the other side.","Don't stop for anything!"]),Game.T(["I can see their world. It's huge.","They know we're here."])),new Mission("THRONE OF THE ARMADA","The world of fire","",2,1,0.5,Game.T(["That's it. The heart of their armada.","Destroy it, and their fleet falls apart.","For New Haven! For everyone!"]),Game.T(["It's over! You did it! We're going home!","Thank you, pilot. Thank you."]))];
  Game.Scenes=[new Scene(1,16742986,6959296),new Scene(2,3201184,6181104),new Scene(0,15734900,6561992),new Scene(3,16752688,10103388),new Scene(0,2676876,682632),new Scene(4,4905215,4866272),new Scene(5,11032831,2901208),new Scene(6,16732360,1095880),new Scene(13,16754748,1348800),new Scene(7,16730656,10491984),new Scene(8,5930239,4857000),new Scene(9,16730776,5907128),new Scene(10,3211184,10117375),new Scene(11,16728272,3162367),new Scene(12,16730730,6956224)];
  Game.Tour=new Int32Array([2,3,0,5,6,7,1,9,8,11,4,13,10,12,14]);
  Game.EndLines=["The armada is broken. The prison ships are open.","Maya and nine thousand others are on their way home.","Captain Reyes, Juno, Doctor Lin and Atlas flew beside you","for the last light year.","","Tonight, every window in New Haven is lit for you."];
  Game.Rime=Col.Hex(7330047);
  Game.Gold=Col.Hex(16766528);
  Game.Shade=Col.Hex(10506495);
  Game.Acid=Col.Hex(2949018);
  Game.Blood=Col.Hex(16720976);
  Game.Honey=Col.Hex(16756764);
  Game.CoolBase=new Float32Array([6.8,6,5.4,2.9,0.5,3.8,7.6,6.6,5.6,2.1,0,4,5.2,5,3.4,5,6.6,3.8,5.6,4.6,6.4,6.6]);
  Game.CoolCut=new Float32Array([0.9,0.9,0.8,0.4,0.09,0.5,1.1,0.9,0.8,0.35,0,0.5,0.7,0.7,0.5,0.7,0.9,0.6,0.8,0.7,0.9,0.9]);
  Game.Story=[["Mayday! Mayday! Somebody help us!","This is New Haven Colony!","They broke through our shields!","The whole city is burning!"],["No, no, no! They're coming back!","Everybody run! Get to the shelters!","There are children in here!","Please! Is anybody out there?"],["Wait! A ship! Pilot, can you hear me?","You are the only one left!","The doors are breaking! Hurry!","Please! Help us! Help us!"]];
  Game.Cream=Col.Hex(15328991);
  Game.Amber=Col.Hex(15247434);
  Game.Mint=Col.Hex(9228212);
  Game.Danger=Col.Hex(16730666);
  Game.Ink=Col.Hex(592913);
  Game.White=Col.Hex(16777215);
  Game.Fire=Col.Hex(16734740);
  Game.FireIn=Col.Hex(16767370);
  Game.Jet=Col.Hex(8830719);
  Game.Hull=Col.Hex(10791084);
  Game.Trim=Col.Hex(10105896);
  Game.RockCol=Col.Hex(8024166);
  Game.TCol=[Col.Hex(6968454),Col.Hex(3964020),Col.Hex(7765050),Col.Hex(9191000),Col.Hex(4614286)];
  Game.TAcc=[Col.Hex(12089599),Col.Hex(3993804),Col.Hex(10810428),Col.Hex(16735400),Col.Hex(5555455)];
  Voxels.Queen=new Sprite([Voxels.Mirror(["##......","###....#","#++##.##",".#++####",".##+++##","..######","....##+#",".....#o#","......##","......+#",".......#"]),Voxels.Mirror(["........",".......#","......##","##..####","#++#####","#+++++##",".#####+#","..##.#o#","......##","......+#",".......#"])]);
  Voxels.Wasp=new Sprite([Voxels.Mirror(["##.....",".###...","..###.#","+..####",".+##+##","...#o##","....###",".....#+","......#"]),Voxels.Mirror([".......",".......","....#.#","#######","+###+##",".+.#o##","....###",".....#+","......#"])]);
  Voxels.Fly=new Sprite([Voxels.Mirror(["##....","#+#...",".#+#.#","..####","...#+#","....o#","....##",".....#"]),Voxels.Mirror(["......","......","...#.#","######","#++#+#",".##.o#","....##",".....#"])]);
  Voxels.Jelly=new Sprite([["...#####...",".#########.","##+#####+##","##ooo#ooo##","###########",".#.##.##.#.",".#..#.#..#.","#...#.#...#"],["...#####...",".#########.","##+#####+##","##ooo#ooo##","###########",".#.##.##.#.","..#.#.#.#..","..#.#.#.#.."]]);
  Voxels.Ray=new Sprite([["....###....","..#######..",".##o###o##.","###########","#.#+###+#.#","#..#...#..#","...#...#...","..##...##.."],["....###....","..#######..",".##o###o##.","###########","###+###+###","...#...#...","..#.....#..",".##.....##."]]);
  Game.TSpr=[Voxels.Queen,Voxels.Wasp,Voxels.Fly,Voxels.Jelly,Voxels.Ray];
  Game.TCell=new Float32Array([7,5.8,6,6,6]);
  Game.TSize=new Float32Array([78,61,56,58,64]);
  Game.TBack=new Float32Array([0.93,0.56,0.74,0.72,0.4]);
  Game.TJet=[new Float32Array([(-0.23),0.23]),new Float32Array([(-0.14),0.14]),new Float32Array([(-0.18),0.18]),new Float32Array([0]),new Float32Array([(-0.25),0.25])];
  Game.TScore=new Int32Array([150,40,20,40,30]);
  Game.BossCol=Col.Hex(8824398);
  Game.UfoCol=Col.Hex(12624000);
  Game.DropName=["RAPID FIRE","EXTRA BOLTS","LASER","SHIELD","ROCKETS","PRISM LASER","HOMING LASERS","REPAIR","WEAPON TOKEN","VENOM SNAKE","BLACK HOLE","CHAIN STORM","ORBIT BLADES","PHOENIX","FROST NOVA","METEOR STORM","RICOCHET DISC","PLASMA WAVE","WING DRONES","FIREWORKS","TWISTER","LASER WEB","ORBITAL STRIKE","KRAKEN ARMS","FIREFLIES","SPIRIT SWORDS","SCISSOR LASER","LASER RAIN","PINBALL LASER","HELIX BEAM","LASER PINWHEEL","THUNDER LANCE","FIRE AND ICE","LASER HYDRA","GRAVITY SAW","PRISM BOMB"];
  Game.Upgrades=new Int32Array([0,1,2,3,4,5,6,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35]);
  Game.DropCol=Game.Natural([Game.Amber,Col.Hex(16742972),Col.Hex(16740256),Col.Hex(11061503),Game.Mint,Col.Hex(16773304),Col.Hex(11511536),Col.Hex(8191882),Col.Hex(16765500),Game.Venom,Game.Void,Game.Volt,Game.Edge,Game.Flame,Col.Hex(11070719),Col.Hex(16747069),Col.Hex(16767050),Col.Hex(14048511),Col.Hex(8369407),Col.Hex(16739253),Col.Hex(7340000),Col.Hex(16732112),Col.Hex(5111732),Col.Hex(9071871),Col.Hex(16761370),Col.Hex(16771496),Col.Hex(16731742),Col.Hex(6084863),Col.Hex(11075402),Col.Hex(16743136),Col.Hex(16762960),Col.Hex(8825087),Col.Hex(10152191),Col.Hex(5046176),Col.Hex(16748592),Col.Hex(15265023)]);
  Game.DropInfo=["Your bolts fire|faster","Two more bolts|side by side","A beam that cuts|through everything","Blocks one hit|completely","Rockets that|explode on impact","A beam that splits|to nearby ships","Lasers that chase|enemies down","Restores|50 HP","","Slithers through|and poisons ships","Drags in ships,|then collapses","Lightning jumps|ship to ship","Spinning blades|guard you","A firebird burns|all in its path","An icy blast that|freezes ships solid","Burning rocks rain|from the sky","Bounces from|ship to ship","Growing waves cut|through the fleet","Little ships fight|at your side","Rockets burst into|coloured stars","A tornado throws|ships around","A spinning star|of laser beams","A huge beam hits|the toughest ship","Tentacles grab|nearby ships","A glowing swarm|hunts for you","Magic swords fly|at your enemies","Two huge beams|snip across the sky","Lasers strike|down from space","A laser that bounces|off every wall","Three beams twist|into a drill of light","Spinning beams burn|ships and shots","Laser plus lightning|off every hit","One beam freezes,|the other burns","Living beams bend|to hunt their prey","Black hole plus|a giant sawblade","Bursts into a wheel|of rainbow lasers"];
  Game.Plan=[new Int32Array([0,1,5,2,0,5,6,3,4]),new Int32Array([2,2,0,6,5,1,4,3,5]),new Int32Array([3,1,4,3,0,6,5,2,3]),new Int32Array([4,6,5,1,4,3,2,0,5])];
  Game.Tints=[Col.Hex(15734900),Col.Hex(6561992),Col.Hex(9188607),Col.Hex(1331400),Col.Hex(16730654),Col.Hex(10491004),Col.Hex(1097888),Col.Hex(3811520)];
  Game.MenuLight=Col.Hex(11057352);
  Game.MenuWarm=Col.Hex(16742958);
  Game.Ice=Col.Hex(9101567);
  Game.Blaze=Col.Hex(16742956);
  Game.bandP=new Float32Array(400);
  Game.bandW=new Float32Array(200);
  Game.bandC=$arr(200,()=>new Col());
  Game.bandHot=$arr(200,()=>new Col());
  Game.SeekCol=Col.Hex(11511536);
  Game.Fork=[Col.Hex(10147061),Col.Hex(10935464),Col.Hex(15778426)];
  Game.Branches=["ATTACK","DEFENCE","SHIP"];
  Game.BranchCol=[Col.Hex(16738888),Col.Hex(6080767),Col.Hex(8843424)];
  Game.Skills=[new Skill("FIREPOWER",3,1,"All your weapons do more damage.","+{0}% damage;8"),new Skill("FAST LOADER",3,1,"All your weapons fire faster.","+{0}% fire rate;6"),new Skill("BIG GAME",3,1,"Extra damage to motherships and cruisers.","+{0}% damage to big ships;12"),new Skill("CAPACITORS",3,1,"The mega laser charges faster.","+{0}% charge speed;15"),new Skill("OVERDRIVE",1,3,"The mega laser burns half as long again.","+{0}% laser time;50"),new Skill("ARMOUR",3,1,"Every ship you fly has more HP.","+{0} HP;15"),new Skill("PLATING",3,1,"Hits cost you less HP.","-{0}% damage taken;8"),new Skill("FIELD REPAIRS",3,1,"Repairs more HP each time you clear a wave.","+{0} HP after a wave;12"),new Skill("ENERGY SHIELD",3,1,"A new shield forms by itself after a while.","Shield every {0} seconds;60 45 30"),new Skill("SPARE SHIP",1,3,"Start each mission with one more ship.","+{0} ship;1"),new Skill("THRUSTERS",3,1,"Your ship flies faster.","+{0}% speed;5"),new Skill("MAGNET",3,1,"Pickups fly to you from farther away.","+{0}% reach;40"),new Skill("REPAIR KITS",3,1,"Repair pickups restore more HP.","+{0} HP from repairs;15"),new Skill("HOT START",3,1,"Missions start with the mega laser part charged.","{0}% charged;33 66 100"),new Skill("EXTRA RACK",1,3,"Room for one more weapon on your ship.","+{0} weapon slot;1")];
  Audio.sfx=new Array(21).fill(null);
  Audio.layers=new Array(4).fill(null);
  Audio.LayerTarget=new Float32Array(4);
  Audio.Volume=0.8;
  Audio.Tempo=1;
  Audio.rnd=new $Random(7);
  Audio.aim=new Float32Array(4);
  Audio.Keys7=["MIN 0 2 3 5 7 8 10","HAR 0 2 3 5 7 8 11","DOR 0 2 3 5 7 9 10","PHR 0 1 3 5 7 8 10","PHD 0 1 4 5 7 8 10","MIX 0 2 4 5 7 9 10","LYD 0 2 4 6 7 9 11","MAJ 0 2 4 5 7 9 11"];
  Audio.Songs=["168 28 MIN 11663377 66771155 0.000.000.000.00 0 ..x...x...x...xx 0...2...3...2... 0 x..xx...x..xx... ....x.......x... x.x.x.x.x.x.x.x. ..............x. ......o.......xx 0 4 0 0 7.7.6.4.7.7.9.7. 4.2.4.6.7.6.4.2. 0.2.4.7.4.2.0.2. 99.7.64.77.6.42. 4...7...9...7.64 abacabad edebedcd","150 31 DOR 11447711 33441177 0--.0-..5--.0-8. 2 ................ 0.3.2.4.3.5.4.2. 2 x.....x...x..... ....x..o....x... x.xxx.x.x.xxx.x. ..........x..... ...o..o....o..o. 2 2 6 .6 4...7...6.4.2... 0.2.4...2...z... 7...9...7.6.4... 4.6.7.4.2.4.0... 0...4...7...4.2. abacabad cecdeceb","172 29 HAR 11114455 66445511 0.0.0.0.0.0.0.0. 0 x.....x.....x... 0.1.2.3.2.1.2.3. 5 x...x...x...x... ....x.......x... x.xxx.xxx.xxx.xx ..x...x...x...x. x..x..x...x.x.x. 0 5 4 .2 0.0.7.0.2.0.4.2. 0.0.7.0.9.8.7.4. 4.4.7.6.4.2.z.0. 7.6.7.4.6.4.2.0. 7...7.8.9...7... abacabad ecedecab","144 33 MIX 11774411 44117755 0..0..8.0.0..58. 3 ..x..x....x..x.. ................ 3 x..x..x...x..x.. ....x..o.o..x..o x.x.x.xxx.x.x.x. ......x.......x. ..o.x...o.o.x... 2 3 0 0 0.24..4.2.0.z.0. 4.4.6.4..2.0.... 7..7.6.4..4.2.0. 0.2.4.2.0...z.0. 7.6.4.7.9.7.6.4. abadabac ecebeced","140 30 PHR 11221177 66772211 0-----..0---..0. 1 ................ 3.......4....... 2 x.....x.......x. ........x....... x...x...x...x... ............x... ....x.....o...x. 1 6 2 .9 0.......1...0... 4.......5...4... 7...8.7.4...1... 0...1.2.4...2.1. 7.......4....... abacabad ecedecab","160 35 MIN 11336677 44661155 0.000.000.000.00 2 ................ 0123432101234543 2 x...x...x...x... ....x.......x... xxxxxxxxxxxxxxxx ..x...x...x...x. ..........o.x.x. 0 1 2 .5 7.4.2.4.7.4.9.7. 0...4...7...6.4. 7.9.B.9.7.4.2.4. 2.4.6.4.7.6.4.2. 7...9...B...9.7. abacabad ecedecbd","174 32 MIN 11776655 66771133 0-----0-..0-5-8- 1 ................ ..3...4...3...5. 0 x.........x..... ....x..o.o..x..o x.xxx.xxx.xxx.xx ......x......... x..o..x..o..x.o. 2 1 0 .5 0...7.6.4...2... 4...7...9...7.6. 7.7.9.7.4.7.6.4. 0.2.4.2.4.6.7... B...9...7...9... abadabac ecebeced","152 36 LYD 11226655 66551122 0...0.8...0.5.8. 2 ....x.......x... 0.2.4.3.5.4.2.3. 2 x...x...x...x... ....x.......x..o x.x.x.x.x.x.x.x. ..x...x...x...x. ..o..o....o..o.. 2 2 1 .5 4.7.9.7.4.7.B.9. 7.4.2.4.0.2.4... 9...7.9.B...9.7. 0.2.4.7.9.7.4.2. 4...2...4...7... abadabcd ecebecad","166 34 MAJ 66441155 44556611 0.000.080.000.58 0 ..x...x...x...x. 0.1.2.3.4.3.2.1. 0 x...x...x...x... ....x.......x... x.xxx.xxx.xxx.xx ..x...x...x...x. ............x.xx 0 1 5 .4 0...4...7...6.4. 7.6.4...2.4.0... 7...9.7.B...9... 4.4.6.7.6.4.2.4. 0.4.7.9.7.4.7... abacabad ecedcecd","148 28 PHD 11221177 44112211 0..0..0.0..0.5.. 2 ................ ..2...3...2...1. 6 x.....x.x.....x. ....o.......x... ..x...x...x...x. ................ x.oxx.o.xoxx.oxx 2 0 6 .6 0.1.2.1.0...z.0. 4.5.4.2.1.2.0... 7.8.7.5.4.5.4.2. 2...1.0.z.0.1.2. 7...7.8.7.5.4... abacabad ecebeced","160 33 DOR 11111144 77441111 0.080.00.80.0080 3 ......x.....x... 0..3..0..4..0.5. 3 x...x...x...x... ....o.......o... ..xx..xx..xx..xx ..x...x...x...x. o..o..o..o..x.x. 1 3 1 0 0..0..0..7..0... 4..4..2..0..z... 7..6..4..2..4... 0.0.7.0.0.6.0.4. 7...4...6...2... ababcbad ddcdebca","156 31 PHR 11112222 66221177 0-0-..0-0-..0-0- 1 x.......x....... 0.......3....... 5 x.xx....x.xx.x.. ....x.......x... x...x...x...x... ..............x. x.....x.....x.xx 0 4 1 .6 0...1...0...4... 7...5...4...1... 0.0.1.0.4.0.2.1. 7.8.7.4.5.4.1.0. 4.......1.....0. abacabad cdcdeced","146 29 MIN 11116677 33667711 0.0.0.0.0.0.0.8. 1 x..x..x......... ................ 3 x...x...x...x... x.ooxoxox.ooxoxx ..x...x...x...x. ................ x..xx..x..x.x..x 1 3 5 0 0.0.4.0.2.0.z.0. 4...2...4.6.7... 7.7.4.7.6.4.2.0. 0.2.4...2.4.6... 7...6...4...2.z. abadabac ecedecbd","164 36 MIN 66771133 44665577 0.0.8.0.0.8.0.8. 3 ................ 0246024602460246 0 x...x...x...x... ....x.......x... x.xxx.xxx.xxx.xx ..x...x...x...x. ......x.......x. 0 1 6 .8 0...2.4.7....... 9...7...4...2... 7.9.7.4.2.4.7... 4...6.7.9...7... B...9.7.9...7.4. abacabad ecedecbd","176 33 HAR 11445511 66441155 0.000.080.000.58 0 ..x...x...x...x. 0123210143212101 5 x...x...x...x.x. ....x.......x... x.xxx.xxx.xxx.xx ..x...x...x...x. x..x..x..x..x.xx 0 4 5 .5 0.4.32342.0.0z01 0.4.32347.6.4.34 7.7.9.7.8.7.6.4. 7676747642424z42 7...8...9.B.9.7. abacabad ecedecdb"];
  R.places=new Uint32Array(15);
  R.cover=new Float32Array(3);
  R.OpenSky=true;
  R.v=new Float32Array(480000);
  R.bFbo=new Uint32Array(6);
  R.bTex=new Uint32Array(6);
  R.bw=new Int32Array(6);
  R.bh=new Int32Array(6);
  R.lights=new Float32Array(320);
  R.gx=new Float32Array(128);
  R.gy=new Float32Array(128);
  R.gw=new Float32Array(128);
  R.adv=new Float32Array(128);
  R.scale=1;
  R.VS="varying vec4 c; varying vec2 uv; varying vec2 wp; uniform vec4 xf; void main(){ c=gl_Color; wp=gl_Vertex.xy; uv=gl_MultiTexCoord0.xy; gl_Position=vec4(gl_Vertex.xy*xf.xy+xf.zw,0.,1.); }";
  R.FS="varying vec4 c; varying vec2 uv; varying vec2 wp; uniform sampler2D t; uniform sampler2D nt; uniform float ln; uniform vec4 lp[40]; uniform vec4 lc[40]; uniform float fn;\nfloat ink(vec2 u){ return (texture2D(t,u).r-.5)*32.; } vec4 letter(){ vec2 u=uv; if(u.x>1.5){ u.x-=2.; float s=smoothstep(-15.,5.,ink(u)); return vec4(s*s); } vec2 X=dFdx(u), Y=dFdy(u); float w=max(.001,length(vec2(length(X),length(Y)))*.7071*2048.)*.62;\nfloat s=0.; s+=clamp(ink(u+X*.125+Y*.375)/w+.5,0.,1.); s+=clamp(ink(u-X*.125-Y*.375)/w+.5,0.,1.); s+=clamp(ink(u+X*.375-Y*.125)/w+.5,0.,1.); s+=clamp(ink(u-X*.375+Y*.125)/w+.5,0.,1.); return vec4(s*.25); }\nvoid main(){ if(fn>.5){ gl_FragColor=letter()*c; return; } vec4 a=texture2D(t,uv), o=a*c; if(ln>.5){ vec4 m=texture2D(nt,uv); vec2 ax=vec2(dFdx(uv.x),-dFdy(uv.x)); ax/=length(ax)+1e-12;\nif(m.a>.02&&c.a>.01){ vec3 q=m.rgb/m.a; vec2 e=q.xy*2.-1.; vec3 n=vec3(ax*e.x-vec2(-ax.y,ax.x)*e.y,sqrt(max(.04,1.-dot(e,e)))), D=vec3(0.), S=vec3(0.);\nfor(int i=0;i<40;i++){ if(float(i)>=ln) break; vec2 d=lp[i].xy-wp; float k=1.-length(d)/lp[i].z; if(k<=0.) continue; k*=k; vec3 L=normalize(vec3(d,38.+lp[i].z*.16)); D+=lc[i].rgb*k*max(0.,dot(n,L)*.86+.14); S+=lc[i].rgb*k*pow(max(0.,dot(n,normalize(L+vec3(0.,0.,1.)))),26.); }\nD/=1.+.80*max(D.r,max(D.g,D.b)); S/=1.+.6*max(S.r,max(S.g,S.b)); o.rgb+=c.a*((min(a.rgb,vec3(1.))*1.45+.04*a.a)*D+S*q.b*a.a*1.1); } } gl_FragColor=o; }";
  R.VQ="varying vec2 uv; void main(){ uv=gl_Vertex.xy*.5+.5; gl_Position=vec4(gl_Vertex.xy,0.,1.); }";
  R.FD="varying vec2 uv; uniform sampler2D t; uniform vec2 px; uniform float cut;\nvec4 S(float x,float y){ vec3 c=min(texture2D(t,uv+vec2(x,y)*px).rgb,vec3(16.)); float w=cut>0.?1./(1.+.6*max(c.r,max(c.g,c.b))):1.; return vec4(c*w,w); }\nvoid main(){ vec4 s=S(0.,0.)*.125+(S(-1.,-1.)+S(1.,-1.)+S(-1.,1.)+S(1.,1.))*.125+(S(-2.,0.)+S(2.,0.)+S(0.,-2.)+S(0.,2.))*.0625+(S(-2.,-2.)+S(2.,-2.)+S(-2.,2.)+S(2.,2.))*.03125; vec3 c=s.rgb/s.w;\nif(cut>0.){ float m=max(c.r,max(c.g,c.b)), h=clamp(m-cut+.3,0.,.6); c*=max(h*h/1.2,m-cut)/max(m,.0001); } gl_FragColor=vec4(c,1.); }";
  R.FU="varying vec2 uv; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,uv+vec2(-px.x*2.,0.)).rgb+texture2D(t,uv+vec2(px.x*2.,0.)).rgb+texture2D(t,uv+vec2(0.,px.y*2.)).rgb+texture2D(t,uv+vec2(0.,-px.y*2.)).rgb; c+=2.*(texture2D(t,uv+px).rgb+texture2D(t,uv-px).rgb+texture2D(t,uv+vec2(px.x,-px.y)).rgb+texture2D(t,uv+vec2(-px.x,px.y)).rgb); gl_FragColor=vec4(c/12.*k,1.); }";
  R.FF="varying vec2 uv; uniform sampler2D s; uniform sampler2D b; uniform float ab; uniform float hurt; uniform float dim; uniform float time; uniform vec4 m; uniform vec4 w[6];\nvec2 toUv(vec2 p){ return vec2((p.x+m.z)/m.x, 1.-(p.y+m.w)/m.y); }\nvoid main(){ vec2 p=vec2(uv.x*m.x-m.z,(1.-uv.y)*m.y-m.w);\nfor(int i=0;i<6;i++){ vec2 d=p-w[i].xy; float l=length(d)+.01; float q=(l-w[i].z)/34.; p-=d/l*w[i].w*exp(-q*q); }\nvec2 u=toUv(p); vec2 d=uv-.5; float q=dot(d,d); vec3 c; c.r=texture2D(s,u+d*ab).r; c.g=texture2D(s,u).g; c.b=texture2D(s,u-d*ab).b;\nc+=texture2D(b,u).rgb*.36; c*=1.-.46*smoothstep(.10,.62,q); c+=hurt*vec3(.95,.10,.12)*q*1.7;\nif(dim>0.) c=mix(c,min(c,vec3(1.)),min(1.,dim*2.)); c=mix(c,vec3(dot(c,vec3(.3,.59,.11)))*vec3(.20,.15,.26)+c*.10,dim);\nfloat k=max(c.r,max(c.g,c.b)); if(k>.66){ float z=.66+.34*(1.-exp(-(k-.66)/.80)); c=mix(c*(z/k),vec3(z),.80*smoothstep(1.3,6.5,k)); }\nfloat l=dot(c,vec3(.25,.62,.13)); c=max(vec3(0.),mix(vec3(l),c,.97)); c=mix(c,c*c*(3.-2.*c),.26); c*=mix(vec3(.96,.99,1.05),vec3(1.03,1.,.95),smoothstep(.05,.75,l));\nvec2 g=gl_FragCoord.xy+fract(time)*61.; c+=(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453)-fract(sin(dot(g,vec2(39.346,11.135)))*24634.6345))*(1./255.+.012*(1.-l)); gl_FragColor=vec4(c,1.); }";
  R.FB_SRC="varying vec2 uv; uniform vec4 m; uniform float time; uniform float scroll; uniform vec4 pl[2]; uniform vec4 ta; uniform vec4 tb;\nfloat h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }\nfloat ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y); }\nfloat fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*ns(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }\nvec2 far(vec2 p){ return (p-vec2(0.,scroll*.10))/900.; } vec3 heart(vec2 q){ float i=floor(-(q.y-.46)/1.75+.5); vec2 o=vec2(i==0.?.36:.16+.70*h(vec2(i,4.)),.46-i*1.75), d=q-o; float a=-.5+.9*(h(vec2(i,9.))-.5); d=mat2(cos(a),sin(a),-sin(a),cos(a))*d; return vec3(d*vec2(.82,1.35),i); }\nfloat h1(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); } float n1(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1.,0.,0.)),f.x),mix(h1(i+vec3(0.,1.,0.)),h1(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h1(i+vec3(0.,0.,1.)),h1(i+vec3(1.,0.,1.)),f.x),mix(h1(i+vec3(0.,1.,1.)),h1(i+vec3(1.,1.,1.)),f.x),f.y),f.z); }\nfloat f3(vec3 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*n1(p); p=p*2.03+vec3(7.1,3.7,1.9); a*=.5; } return s; }\nvec3 planet(vec3 c, vec2 p, vec4 P){ vec2 d=(p-P.xy)/P.z; float l=length(d); if(l>1.4) return c; vec3 L=normalize(vec3(-.60,-.62,.50)), n=vec3(d,sqrt(max(0.,1.-l*l))), q=n, g, air; float s=P.w*37., t=time*.007, nl=dot(n,L), day=max(0.,nl), spec=0., haze=1.;\nq.xy=mat2(.93,.37,-.37,.93)*q.xy; q.xz=mat2(cos(t),sin(t),-sin(t),cos(t))*q.xz;\nif(P.w<.42){ float h=f3(q*1.7+s), land=smoothstep(.485,.515,h+.10*(f3(q*7.+s)-.5)); vec3 e=mix(vec3(.045,.070,.022),vec3(.27,.19,.10),smoothstep(.35,.62,f3(q*3.3+9.+s))); e=mix(e,vec3(.72,.76,.80),smoothstep(.70,.80,abs(q.y)+.25*(h-.5))); e*=.6+.8*f3(q*15.);\nfloat cl=smoothstep(.46,.70,f3(q*vec3(2.2,3.4,2.2)+1.5*f3(q*2.6+s)+vec3(t*1.5,s,0.))); g=mix(mix(vec3(.006,.022,.060),e,land),vec3(.80,.82,.85),cl*.92); spec=pow(max(0.,reflect(-L,n).z),34.)*(1.-land)*(1.-cl)*.55; air=vec3(.22,.46,1.); }\nelse if(P.w<.74){ float w=f3(q*vec3(1.7,6.,1.7)+s), b=q.y*6.+(w-.5)*1.5+.35*f3(q*vec3(5.,22.,5.)+s); g=mix(vec3(.30,.19,.115),vec3(.62,.50,.36),.5+.5*sin(b*1.9+s)); g=mix(g,vec3(.34,.14,.07),.7*smoothstep(.55,1.,sin(b*3.3+1.))); g*=.75+.5*f3(q*vec3(3.,26.,3.)+w*2.); air=vec3(.62,.46,.30)*.6; }\nelse { vec3 u=q*3.1+s; float a=f3(u), e=f3(u+L*.05); float r=1.-smoothstep(.02,.10,abs(n1(q*5.+s)-.72)); g=mix(vec3(.045,.040,.038),vec3(.23,.20,.175),smoothstep(.30,.66,a))*(.7+.7*f3(q*13.+s))*(1.+.35*r); day=max(0.,nl+(a-e)*9.*(1.-.5*day)); air=vec3(.35,.28,.24)*.10; haze=.1; }\ng=g*day*2.7*(1.+vec3(.55,.05,-.25)*haze*exp(-nl*nl*60.))+vec3(1.3,1.15,.95)*spec*day; g+=air*pow(1.-n.z,3.2)*max(0.,nl+.12)*.95+air*.0025; g=pow(1.-exp(-g*.50),vec3(.4545)); if(l>1.) c+=air*(exp(-(l-1.)*70.)*.50+exp(-(l-1.)*13.)*.12)*smoothstep(-.25,.55,dot(d/l,L.xy));\nfloat w=1.3/P.z; return mix(c,g,1.-smoothstep(1.-w,1.+w*.4,l)); }\nfloat pt(vec2 g, float cut){ vec2 i=floor(g), f=g-i-.5; float r=h(i), b=h(i+7.3); vec2 o=vec2(h(i+1.7),h(i+3.1))*.6-.3; float d=length(f-o); return r>cut?(.25+1.6*pow(b,6.))*smoothstep(.17+.16*b,.0,d):0.; }\nuniform sampler2D t; void main(){ vec2 p=vec2(uv.x*m.x-m.z,(1.-uv.y)*m.y-m.w); vec2 s0=p-vec2(0.,scroll*.05); vec4 nb=texture2D(t,uv); vec3 c=nb.rgb; float dust=nb.a;\nfloat st=pt(s0/7.,.90)*.30+pt(s0/12.+31.,.955)*.58; vec3 tint=mix(vec3(1.,.86,.72),vec3(.78,.88,1.),h(floor(s0/12.+31.)+2.)); c+=tint*st*min(1.,dust);\nvec3 H=heart(far(p)); float hr=length(H.xy), sw=exp(-hr*hr*8.); vec2 s1=p-vec2(0.,scroll*.10); if(sw>.02) c+=mix(vec3(.35,.70,1.),vec3(1.),h(floor(s1/6.)+5.))*(pt(s1/4.6+3.,1.-.62*sw)*.75+pt(s1/8.+13.,1.-.38*sw)*1.05)*min(1.,sw*1.8)*(.35+1.3*ns(s1/34.));\nc=planet(c,p,pl[1]); c=planet(c,p,pl[0]); gl_FragColor=vec4(c,1.); }";
  R.FB_GAS=($s(($s(($s(($s(($s(($s(($s(($s(($s(R.FB_SRC.substr(0,R.FB_SRC.indexOf("float h1(")))+"void main(){ vec2 p=vec2(uv.x*m.x-m.z,(1.-uv.y)*m.y-m.w); vec2 q=far(p); float tt=time*.004;\n"))+"vec2 w=vec2(fbm(q*1.25+vec2(3.1,tt)),fbm(q*1.25+vec2(17.7,5.2-tt)))-.48; float n=fbm(q*1.35+w*2.1+vec2(7.,1.)), k=fbm(q*2.7+w*3.2+vec2(1.7,9.2)), f=fbm(q*7.5+w*5.+n*2.), g=fbm(q*24.+w*9.), veil=smoothstep(.62,.40,fbm(q*4.1+w*4.5+vec2(3.,27.))+.22*(g-.48));\n"))+"float body=smoothstep(.30,.66,n*.72+k*.36), hollow=smoothstep(.56,.36,fbm(q*1.7+w*2.6+vec2(23.,4.))); body*=(.10+.90*hollow)*(.34+.66*veil);\n"))+"vec3 c=vec3(.012,.006,.024)+mix(mix(tb.rgb,ta.rgb,smoothstep(.38,.60,k*.6+n*.45)),ta.rgb*vec3(1.,.55,.45),smoothstep(.48,.68,fbm(q*.9+vec2(51.,3.))))*body*(.10+3.6*f*f*f+.30*k)*(.45+1.15*g)*1.05; c+=tb.rgb*.15*(.3+n);\n"))+"float r1=abs(fbm(q*1.05+w*2.3+vec2(31.,2.))-.485), r2=abs(fbm(q*1.9+w*3.1+vec2(41.,8.))-.50), gate=smoothstep(.47,.60,fbm(q*1.3+vec2(61.,7.))), th=(exp(-r1*r1*4200.)*smoothstep(.34,.62,k)*gate+.30*exp(-r2*r2*6500.)*smoothstep(.46,.68,n))*(.15+1.9*g), halo=exp(-r1*r1*300.)*smoothstep(.30,.62,k)*(.25+.75*gate)*(.4+1.2*g);\n"))+"c+=ta.rgb*halo*(.20+.75*f)*.62+(ta.rgb*.75+vec3(.30,.16,.24))*th*(.25+3.2*f*f)*.95;\n"))+"vec3 H=heart(q); H.xy+=w*.42+(vec2(f,g)-.48)*.16; float hr=length(H.xy)+.0001; vec2 hd=H.xy/hr; float ray=fbm(hd*2.6+vec2(H.z*3.,hr*3.4)), fine=fbm(hd*8.+vec2(hr*15.,H.z))*.55+g*.5, glow=exp(-hr*hr*9.), core=exp(-hr*hr*42.);\n"))+"vec3 blue=mix(vec3(.10,.30,1.),vec3(.25,.78,1.),core+.35*ray); c=mix(c,c*.45,glow*.7); float lace=exp(-pow((fine-.50)*13.,2.)); c+=blue*glow*pow(ray*1.7,2.4)*(.10+3.2*fine*fine+.75*lace)*.85+vec3(.62,.90,1.)*core*(.10+2.6*fine*fine+.55*lace); c+=vec3(.42,.16,.85)*exp(-hr*hr*3.6)*(.10+.40*k);\n"))+"gl_FragColor=vec4(c,.55+.45*body+glow); }");
  R.skyA=new Col();
  R.skyB=new Col();
  R.planet=new Float32Array(8);
  R.waves=new Float32Array(24);
  R.zs=1;
  Fleet.Name=["VANGUARD","TEMPEST","GLACIER","TITAN","PHANTOM","MANTA WING","THORN LANCER","HIVE CARRIER"];
  Fleet.Element=["FIRE","STORM","FROST","SIEGE","SHADOW","VENOM","BLOOD CRYSTAL","DRONES"];
  Fleet.Ability=["FIRESTORM","THUNDERCLAP","FROST ARROWS","SIEGE SHELLS","SHADOW BLADES","TOXIC TIDE","CRYSTAL SPEAR","SWARM"];
  Fleet.About=["Shots set enemies on fire. Burning ships explode.","Every fourth hit jumps to nearby ships as lightning.","Shots slow enemies down, then freeze them solid.","Heavy shells also hurt everything near the hit.","Shots bend toward their targets.","Shots poison enemies, and the poison spreads.","Shots go through three ships. Each kill repairs you.","Two drones always fight at your side."];
  Fleet.Deed=["A fan of fireballs bursts among the enemy.","Lightning strikes ships down from the sky.","Ice arrows hunt, freeze and shatter ships.","Two huge blasts that also clear enemy shots.","Two blades fly out, cut through, and come back.","A wave of venom rolls up the whole screen.","A giant spear goes through everything ahead.","Eight hunting drones pour out of the hive."];
  Fleet.Need=new Int32Array([0,2,4,6,8,10,12,14]);
  Fleet.AllOpen=true;
  Fleet.Hp=new Float32Array([100,90,80,170,80,105,85,140]);
  Fleet.Speed=new Float32Array([590,560,740,450,620,640,680,480]);
  Fleet.Power=new Float32Array([1,0.95,1,1.2,1,0.95,1.1,0.95]);
  Fleet.Rate=new Float32Array([1,1.3,1.1,0.85,1,1.05,0.95,1]);
  Fleet.Mega=new Float32Array([1,1,1.1,0.8,2,1.1,1.2,1]);
  Fleet.Wait=new Float32Array([5.4,5,5.2,5.6,4.8,6,5.4,6]);
  Fleet.Paint=[Col.Hex(14688284),Col.Hex(16087570),Col.Hex(1998064),Col.Hex(15245850),Col.Hex(8006614),Col.Hex(1026154),Col.Hex(12849198),Col.Hex(15773726)];
  Fleet.Second=[Col.Hex(15133424),Col.Hex(2903174),Col.Hex(12577023),Col.Hex(15591128),Col.Hex(2079116),Col.Hex(12120284),Col.Hex(14999014),Col.Hex(3814962)];
  Fleet.Bolt=[Col.Hex(16756832),Col.Hex(16769658),Col.Hex(10282239),Col.Hex(16762458),Col.Hex(14264575),Col.Hex(9240512),Col.Hex(16743576),Col.Hex(16761412)];
  Fleet.Trail=[Col.Hex(16730644),Col.Hex(16756768),Col.Hex(2923775),Col.Hex(16747036),Col.Hex(9059583),Col.Hex(1628298),Col.Hex(16719438),Col.Hex(16751120)];
  Fleet.Jets=[new Float32Array([8,43,0.85]),new Float32Array([8.4,40,0.9]),new Float32Array([6.8,41,0.75]),new Float32Array([0,47,1.05,16,43,0.9,31,40,0.7]),new Float32Array([6.8,43,0.8]),new Float32Array([9.7,40,0.8]),new Float32Array([0,48,1]),new Float32Array([0,44,1,19.5,55,0.8,40,45,0.65])];
  Fleet.Hull=["#define GEM vec3(.12,.95,1.7)\n#define CC vec3(.50,.52,.56)\n#define GD vec3(1.05,.66,.20)\n#define JET vec3(.35,.85,1.7)\n\n#define CRAFT\n#define GLOSS\n#define TILT -.20\nfloat cy(vec3 p, float r, float h){ vec2 d=vec2(length(p.xz)-r,abs(p.y)-h); return min(max(d.x,d.y),0.)+length(max(d,0.))-.006; }\n// a curved blade: broad at angle a0, needle sharp at a1\nfloat claw(vec2 p, vec2 c, float R, float w, float a0, float a1){ vec2 q=p-c; float a=atan(q.y,q.x), m=(a0+a1)*.5; a=mod(a-m+3.14159,6.28318)-3.14159+m; float t=clamp((a-a0)/(a1-a0),0.,1.), k=mix(a0,a1,t); return length(q-R*vec2(cos(k),sin(k)))-w*pow(1.-t,.62)*(.62+.38*smoothstep(0.,.35,t)); }\n// an armour plate with a second, smaller plate on top\nfloat pl(float d, float z, float h){ return min(slab(d,z,h,.014),slab(d+.034,z-.022,h,.010)); }\nfloat fea(vec2 p, vec2 o, float a, float w, float l){ vec2 q=p-o; float c=cos(a), s=sin(a); q=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return quad(q,vec2(-w,0.),vec2(w,.04),vec2(w*.55,l*.82),vec2(-w*.45,l)); }\nvec2 gun(vec2 r, vec3 p, vec3 o, float s, float m){ vec3 q=(p-o)/s; if(length(q)>.75) return U(r,vec2((length(q)-.55)*s,m)); r=U(r,vec2(cy(q,.088,.125)*s,m)); r=U(r,vec2(min(cy(q-vec3(0.,.115,0.),.106,.020),min(cy(q+vec3(0.,.115,0.),.106,.026),cy(q-vec3(0.,.345,0.),.048,.022)))*s,3.)); r=U(r,vec2(cy(q-vec3(0.,.185,0.),.066,.050)*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.29,0.),.036,.10)*s,6.)); r=U(r,vec2(cy(q-vec3(0.,.012,0.),.0925,.016)*s,5.)); return U(r,vec2(cap(q,vec3(0.,-.14,0.),vec3(0.,-.21,0.),.070,.030)*s,6.)); }\nvec2 eng(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2(cy(q,.098,.085)*s,3.)); r=U(r,vec2(min(cy(q-vec3(0.,.045,0.),.112,.018),cy(q+vec3(0.,.070,0.),.112,.018))*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.14,0.),.082,.07)*s,6.)); return U(r,vec2((length(q+vec3(0.,.120,0.))-.078)*s,7.)); }\nvec2 core(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2((length(vec2(length(q.xy)-1.,q.z))-.24)*s,3.)); r=U(r,vec2((length(vec2(length(q.xy)-1.46,q.z+.18))-.17)*s,3.3)); return U(r,vec2((length(q*vec3(1.,1.,1.5)+vec3(0.,0.,.12))-.88)*.62*s,5.)); }\nvoid lac(vec3 c, vec3 p){ vec2 q=plate(p,.95), w=plate(p+vec3(0.,1.7,0.),2.3); float g=fb(p*6.); float d=n3(vec3(p.x*9.,p.y*2.2,3.)); alb=c*(.52+.52*q.y)*(.90+.20*w.y)*(.70+.50*g)*(.72+.50*d); alb*=(.30+.70*q.x)*mix(1.,.50+.50*w.x,step(.62,q.y)); float line=step(.86,q.y)*(1.-q.x); emi=GEM*.55*line; met=.30; rgh=.22+.16*g; }\nvoid mat(float m, vec3 p){ p.xz=rot(fr)*p.xz; float x=abs(p.x); emi=vec3(0.); glo=1.; float br=n3(vec3(p.x*46.,p.y*5.,p.z*20.));\n if(m<1.5) lac(lin(ca),p); else if(m<2.2) lac(lin(cb),p); else if(m<2.7) lac(CC,p); else if(m<3.15){ alb=vec3(.60,.645,.71)*(.62+.42*br); met=1.; rgh=.20+.10*br; } else if(m<3.5){ alb=GD*(.70+.40*br); met=1.; rgh=.17+.10*br; }\n else if(m<4.5) glass(GEM*.10); else if(m<5.5) lamp(GEM*.85); else if(m<6.5){ float s=smoothstep(.25,.45,abs(fract(p.y*17.)-.5)*2.); alb=vec3(.045,.050,.062)*(.45+1.1*s)*(.8+.5*br); met=.85; rgh=.34; } else lamp(JET); }\nvec2 map(vec3 p){ p.xz=rot(fr)*p.xz; p.x=abs(p.x); vec2 P=p.xy; vec2 r=vec2(pl(quad(P,vec2(-.03,.46),vec2(.165,.34),vec2(.235,-.26),vec2(-.03,-.52)),p.z-.02,.085),1.);\n r=U(r,vec2(pl(quad(P,vec2(-.03,1.04),vec2(.030,1.00),vec2(.115,.44),vec2(-.03,.38)),p.z-.035,.050),1.)); r=U(r,vec2(slab(quad(P,vec2(.062,.86),vec2(.100,.80),vec2(.205,.36),vec2(.130,.34)),p.z,.045,.012),2.)); r=U(r,vec2(pl(quad(P,vec2(.105,.28),vec2(.170,.25),vec2(.215,-.16),vec2(.135,-.27)),p.z-.115,.018),2.));\n r=U(r,vec2(slab(quad(P,vec2(-.03,-.17),vec2(.095,-.21),vec2(.070,-.46),vec2(-.03,-.54)),p.z-.115,.020,.012),3.3)); r=U(r,vec2(slab(max(abs(fract((p.y-P.x*.9)*14.)-.5)*.0714-.012,max(P.x-.075,abs(p.y-.26)-.075)),p.z-.115,.018,.004),3.3));\n r=core(r,p,vec3(0.,.02,.125),.066); r=U(r,vec2(ell(p-vec3(0.,.52,.095),vec3(.050,.185,.065)),4.));\n r=U(r,vec2(pl(quad(P,vec2(.20,.13),vec2(.56,-.04),vec2(.56,-.26),vec2(.20,-.32)),p.z,.045),2.)); float w=claw(P,vec2(.40,-.70),.60,.165,1.75,-.30); r=U(r,vec2(pl(w,p.z+.015,.030),1.)); r=U(r,vec2(slab(claw(P,vec2(.40,-.70),.725,.034,1.60,-.16),p.z,.030,.010),3.3)); r=U(r,vec2(slab(claw(P,vec2(.40,-.70),.575,.055,1.45,.05),p.z-.030,.020,.010),2.));\n r=U(r,vec2(slab(claw(P,vec2(.33,-.72),.34,.085,1.50,-.45),p.z+.045,.022,.012),3.)); r=U(r,vec2(slab(quad(P,vec2(.17,-.30),vec2(.255,-.34),vec2(.300,-.94),vec2(.225,-.74)),p.z+.01,.028,.014),1.)); r=U(r,vec2(slab(quad(P,vec2(.60,-.05),vec2(.68,-.10),vec2(.665,.18),vec2(.635,.30)),p.z,.018,.010),3.));\n r=gun(r,p,vec3(.385,.13,.045),1.,2.); r=eng(r,p,vec3(.125,-.555,.01),.92); return r; }\n","#define GEM vec3(.20,.75,1.8)\n#define CC vec3(.55,.60,.68)\n#define GD vec3(1.05,.70,.26)\n#define JET vec3(1.7,.72,.22)\n\n#define CRAFT\n#define GLOSS\n#define TILT -.20\nfloat cy(vec3 p, float r, float h){ vec2 d=vec2(length(p.xz)-r,abs(p.y)-h); return min(max(d.x,d.y),0.)+length(max(d,0.))-.006; }\n// a curved blade: broad at angle a0, needle sharp at a1\nfloat claw(vec2 p, vec2 c, float R, float w, float a0, float a1){ vec2 q=p-c; float a=atan(q.y,q.x), m=(a0+a1)*.5; a=mod(a-m+3.14159,6.28318)-3.14159+m; float t=clamp((a-a0)/(a1-a0),0.,1.), k=mix(a0,a1,t); return length(q-R*vec2(cos(k),sin(k)))-w*pow(1.-t,.62)*(.62+.38*smoothstep(0.,.35,t)); }\n// an armour plate with a second, smaller plate on top\nfloat pl(float d, float z, float h){ return min(slab(d,z,h,.014),slab(d+.034,z-.022,h,.010)); }\nfloat fea(vec2 p, vec2 o, float a, float w, float l){ vec2 q=p-o; float c=cos(a), s=sin(a); q=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return quad(q,vec2(-w,0.),vec2(w,.04),vec2(w*.55,l*.82),vec2(-w*.45,l)); }\nvec2 gun(vec2 r, vec3 p, vec3 o, float s, float m){ vec3 q=(p-o)/s; if(length(q)>.75) return U(r,vec2((length(q)-.55)*s,m)); r=U(r,vec2(cy(q,.088,.125)*s,m)); r=U(r,vec2(min(cy(q-vec3(0.,.115,0.),.106,.020),min(cy(q+vec3(0.,.115,0.),.106,.026),cy(q-vec3(0.,.345,0.),.048,.022)))*s,3.)); r=U(r,vec2(cy(q-vec3(0.,.185,0.),.066,.050)*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.29,0.),.036,.10)*s,6.)); r=U(r,vec2(cy(q-vec3(0.,.012,0.),.0925,.016)*s,5.)); return U(r,vec2(cap(q,vec3(0.,-.14,0.),vec3(0.,-.21,0.),.070,.030)*s,6.)); }\nvec2 eng(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2(cy(q,.098,.085)*s,3.)); r=U(r,vec2(min(cy(q-vec3(0.,.045,0.),.112,.018),cy(q+vec3(0.,.070,0.),.112,.018))*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.14,0.),.082,.07)*s,6.)); return U(r,vec2((length(q+vec3(0.,.120,0.))-.078)*s,7.)); }\nvec2 core(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2((length(vec2(length(q.xy)-1.,q.z))-.24)*s,3.)); r=U(r,vec2((length(vec2(length(q.xy)-1.46,q.z+.18))-.17)*s,3.3)); return U(r,vec2((length(q*vec3(1.,1.,1.5)+vec3(0.,0.,.12))-.88)*.62*s,5.)); }\nvoid lac(vec3 c, vec3 p){ vec2 q=plate(p,.95), w=plate(p+vec3(0.,1.7,0.),2.3); float g=fb(p*6.); float d=n3(vec3(p.x*9.,p.y*2.2,3.)); alb=c*(.52+.52*q.y)*(.90+.20*w.y)*(.70+.50*g)*(.72+.50*d); alb*=(.30+.70*q.x)*mix(1.,.50+.50*w.x,step(.62,q.y)); float line=step(.86,q.y)*(1.-q.x); emi=GEM*.55*line; met=.30; rgh=.22+.16*g; }\nvoid mat(float m, vec3 p){ p.xz=rot(fr)*p.xz; float x=abs(p.x); emi=vec3(0.); glo=1.; float br=n3(vec3(p.x*46.,p.y*5.,p.z*20.));\n if(m<1.5) lac(lin(ca),p); else if(m<2.2) lac(lin(cb),p); else if(m<2.7) lac(CC,p); else if(m<3.15){ alb=vec3(.60,.645,.71)*(.62+.42*br); met=1.; rgh=.20+.10*br; } else if(m<3.5){ alb=GD*(.70+.40*br); met=1.; rgh=.17+.10*br; }\n else if(m<4.5) glass(GEM*.10); else if(m<5.5) lamp(GEM*.85); else if(m<6.5){ float s=smoothstep(.25,.45,abs(fract(p.y*17.)-.5)*2.); alb=vec3(.045,.050,.062)*(.45+1.1*s)*(.8+.5*br); met=.85; rgh=.34; } else lamp(JET); }\nvec2 map(vec3 p){ p.xz=rot(fr)*p.xz; p.x=abs(p.x); vec2 P=p.xy; vec2 r=vec2(pl(quad(P,vec2(-.03,.40),vec2(.185,.24),vec2(.215,-.30),vec2(-.03,-.48)),p.z-.02,.095),1.);\n r=U(r,vec2(pl(quad(P,vec2(-.03,.90),vec2(.055,.80),vec2(.125,.36),vec2(-.03,.30)),p.z-.045,.045),2.)); r=U(r,vec2(slab(quad(P,vec2(.045,.62),vec2(.150,.74),vec2(.200,.30),vec2(.110,.24)),p.z-.01,.045,.012),1.)); r=U(r,vec2(slab(quad(P,vec2(.115,.66),vec2(.150,.98),vec2(.185,.56),vec2(.150,.50)),p.z,.018,.008),3.3));\n r=U(r,vec2(pl(quad(P,vec2(.080,.20),vec2(.160,.17),vec2(.185,-.20),vec2(.105,-.32)),p.z-.125,.016),2.)); r=core(r,p,vec3(0.,.00,.135),.060); r=U(r,vec2(slab(quad(P,vec2(-.03,-.14),vec2(.080,-.18),vec2(.050,-.44),vec2(-.03,-.50)),p.z-.125,.018,.010),3.3)); r=U(r,vec2(ell(p-vec3(0.,.47,.10),vec3(.045,.150,.055)),4.));\n for(int i=0;i<5;i++){ float k=float(i), a=.10+.26*k; r=U(r,vec2(slab(fea(P,vec2(.46+.040*k,-.06-.055*k),a,.048,.80-.085*k),p.z+.012*k-.030,.014,.010),mod(k,2.)<.5?3.:2.)); }\n r=U(r,vec2(pl(quad(P,vec2(.17,.10),vec2(.50,.08),vec2(.68,-.32),vec2(.20,-.30)),p.z-.030,.050),1.)); r=U(r,vec2(pl(quad(P,vec2(.27,.02),vec2(.44,.02),vec2(.53,-.20),vec2(.29,-.20)),p.z-.100,.016),2.)); r=U(r,vec2(slab(fea(P,vec2(.52,-.24),2.35,.062,.58),p.z+.01,.022,.012),1.)); r=U(r,vec2(slab(fea(P,vec2(.40,-.26),2.72,.055,.52),p.z+.025,.022,.012),2.)); r=U(r,vec2(slab(fea(P,vec2(.535,-.26),2.35,.020,.50),p.z-.022,.012,.006),3.3));\n r=gun(r,p,vec3(.335,.20,.060),.86,1.); r=gun(r,p,vec3(.200,.34,-.02),.66,2.); r=eng(r,p,vec3(.13,-.50,.01),.98); return r; }\n","#define GEM vec3(.35,1.25,1.8)\n#define CC vec3(.10,.22,.55)\n#define GD vec3(.55,.80,1.05)\n#define JET vec3(.30,.95,1.8)\n\n#define CRAFT\n#define GLOSS\n#define TILT -.20\nfloat cy(vec3 p, float r, float h){ vec2 d=vec2(length(p.xz)-r,abs(p.y)-h); return min(max(d.x,d.y),0.)+length(max(d,0.))-.006; }\n// a curved blade: broad at angle a0, needle sharp at a1\nfloat claw(vec2 p, vec2 c, float R, float w, float a0, float a1){ vec2 q=p-c; float a=atan(q.y,q.x), m=(a0+a1)*.5; a=mod(a-m+3.14159,6.28318)-3.14159+m; float t=clamp((a-a0)/(a1-a0),0.,1.), k=mix(a0,a1,t); return length(q-R*vec2(cos(k),sin(k)))-w*pow(1.-t,.62)*(.62+.38*smoothstep(0.,.35,t)); }\n// an armour plate with a second, smaller plate on top\nfloat pl(float d, float z, float h){ return min(slab(d,z,h,.014),slab(d+.034,z-.022,h,.010)); }\nfloat fea(vec2 p, vec2 o, float a, float w, float l){ vec2 q=p-o; float c=cos(a), s=sin(a); q=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return quad(q,vec2(-w,0.),vec2(w,.04),vec2(w*.55,l*.82),vec2(-w*.45,l)); }\nvec2 gun(vec2 r, vec3 p, vec3 o, float s, float m){ vec3 q=(p-o)/s; if(length(q)>.75) return U(r,vec2((length(q)-.55)*s,m)); r=U(r,vec2(cy(q,.088,.125)*s,m)); r=U(r,vec2(min(cy(q-vec3(0.,.115,0.),.106,.020),min(cy(q+vec3(0.,.115,0.),.106,.026),cy(q-vec3(0.,.345,0.),.048,.022)))*s,3.)); r=U(r,vec2(cy(q-vec3(0.,.185,0.),.066,.050)*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.29,0.),.036,.10)*s,6.)); r=U(r,vec2(cy(q-vec3(0.,.012,0.),.0925,.016)*s,5.)); return U(r,vec2(cap(q,vec3(0.,-.14,0.),vec3(0.,-.21,0.),.070,.030)*s,6.)); }\nvec2 eng(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2(cy(q,.098,.085)*s,3.)); r=U(r,vec2(min(cy(q-vec3(0.,.045,0.),.112,.018),cy(q+vec3(0.,.070,0.),.112,.018))*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.14,0.),.082,.07)*s,6.)); return U(r,vec2((length(q+vec3(0.,.120,0.))-.078)*s,7.)); }\nvec2 core(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2((length(vec2(length(q.xy)-1.,q.z))-.24)*s,3.)); r=U(r,vec2((length(vec2(length(q.xy)-1.46,q.z+.18))-.17)*s,3.3)); return U(r,vec2((length(q*vec3(1.,1.,1.5)+vec3(0.,0.,.12))-.88)*.62*s,5.)); }\nvoid lac(vec3 c, vec3 p){ vec2 q=plate(p,.95), w=plate(p+vec3(0.,1.7,0.),2.3); float g=fb(p*6.); float d=n3(vec3(p.x*9.,p.y*2.2,3.)); alb=c*(.52+.52*q.y)*(.90+.20*w.y)*(.70+.50*g)*(.72+.50*d); alb*=(.30+.70*q.x)*mix(1.,.50+.50*w.x,step(.62,q.y)); float line=step(.86,q.y)*(1.-q.x); emi=GEM*.55*line; met=.30; rgh=.22+.16*g; }\nvoid mat(float m, vec3 p){ p.xz=rot(fr)*p.xz; float x=abs(p.x); emi=vec3(0.); glo=1.; float br=n3(vec3(p.x*46.,p.y*5.,p.z*20.));\n if(m<1.5) lac(lin(ca),p); else if(m<2.2) lac(lin(cb),p); else if(m<2.7) lac(CC,p); else if(m<3.15){ alb=vec3(.60,.645,.71)*(.62+.42*br); met=1.; rgh=.20+.10*br; } else if(m<3.5){ alb=GD*(.70+.40*br); met=1.; rgh=.17+.10*br; }\n else if(m<4.5) glass(GEM*.10); else if(m<5.5) lamp(GEM*.85); else if(m<6.5){ float s=smoothstep(.25,.45,abs(fract(p.y*17.)-.5)*2.); alb=vec3(.045,.050,.062)*(.45+1.1*s)*(.8+.5*br); met=.85; rgh=.34; } else lamp(JET); }\nvec2 map(vec3 p){ p.xz=rot(fr)*p.xz; p.x=abs(p.x); vec2 P=p.xy; vec2 r=vec2(pl(quad(P,vec2(-.03,.36),vec2(.150,.22),vec2(.185,-.28),vec2(-.03,-.50)),p.z-.02,.085),2.);\n r=U(r,vec2(pl(quad(P,vec2(-.03,1.06),vec2(.022,1.02),vec2(.100,.34),vec2(-.03,.28)),p.z-.035,.045),1.)); r=U(r,vec2(slab(quad(P,vec2(.045,.70),vec2(.120,.60),vec2(.165,.16),vec2(.095,.14)),p.z-.005,.050,.012),2.)); r=U(r,vec2(slab(quad(P,vec2(.075,.12),vec2(.140,.10),vec2(.165,-.22),vec2(.090,-.32)),p.z-.115,.018,.010),1.));\n r=core(r,p,vec3(0.,-.06,.125),.078); r=U(r,vec2(ell(p-vec3(0.,.42,.085),vec3(.044,.210,.058)),4.)); r=U(r,vec2(slab(quad(P,vec2(-.03,-.24),vec2(.075,-.27),vec2(.045,-.50),vec2(-.03,-.56)),p.z-.110,.018,.010),3.));\n r=U(r,vec2(pl(quad(P,vec2(.15,.10),vec2(.62,-.02),vec2(.70,-.22),vec2(.17,-.28)),p.z,.045),2.4)); float w=claw(P,vec2(.16,.00),.70,.150,-.72,.88); r=U(r,vec2(pl(w,p.z,.032),1.)); r=U(r,vec2(slab(claw(P,vec2(.16,.00),.665,.040,-.60,.72),p.z-.034,.020,.008),2.)); r=U(r,vec2(slab(claw(P,vec2(.16,.00),.805,.030,-.62,.70),p.z,.024,.008),3.));\n r=U(r,vec2(pl(claw(P,vec2(.20,.04),.68,.130,-.50,-1.42),p.z+.02,.028),1.)); r=U(r,vec2(slab(claw(P,vec2(.20,.04),.66,.040,-.55,-1.25),p.z-.015,.018,.008),2.));\n for(int i=0;i<4;i++){ float k=float(i); r=U(r,vec2(slab(fea(P,vec2(.265+.095*k,.00-.018*k),.02+.05*k,.030,.44-.055*k),p.z-.030,.016,.008),k<.5||k>2.5?3.:5.)); } r=U(r,vec2(slab(fea(P,vec2(.30,-.22),2.95,.050,.50),p.z+.01,.020,.010),1.)); r=U(r,vec2(slab(fea(P,vec2(.44,-.20),2.80,.042,.36),p.z+.02,.018,.010),3.));\n r=eng(r,p,vec3(.105,-.535,.01),.80); return r; }\n","#define GEM vec3(1.8,.55,.08)\n#define CC vec3(.72,.70,.66)\n#define GD vec3(1.10,.68,.20)\n#define JET vec3(1.8,.70,.18)\n\n#define CRAFT\n#define GLOSS\n#define TILT -.20\nfloat cy(vec3 p, float r, float h){ vec2 d=vec2(length(p.xz)-r,abs(p.y)-h); return min(max(d.x,d.y),0.)+length(max(d,0.))-.006; }\n// a curved blade: broad at angle a0, needle sharp at a1\nfloat claw(vec2 p, vec2 c, float R, float w, float a0, float a1){ vec2 q=p-c; float a=atan(q.y,q.x), m=(a0+a1)*.5; a=mod(a-m+3.14159,6.28318)-3.14159+m; float t=clamp((a-a0)/(a1-a0),0.,1.), k=mix(a0,a1,t); return length(q-R*vec2(cos(k),sin(k)))-w*pow(1.-t,.62)*(.62+.38*smoothstep(0.,.35,t)); }\n// an armour plate with a second, smaller plate on top\nfloat pl(float d, float z, float h){ return min(slab(d,z,h,.014),slab(d+.034,z-.022,h,.010)); }\nfloat fea(vec2 p, vec2 o, float a, float w, float l){ vec2 q=p-o; float c=cos(a), s=sin(a); q=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return quad(q,vec2(-w,0.),vec2(w,.04),vec2(w*.55,l*.82),vec2(-w*.45,l)); }\nvec2 gun(vec2 r, vec3 p, vec3 o, float s, float m){ vec3 q=(p-o)/s; if(length(q)>.75) return U(r,vec2((length(q)-.55)*s,m)); r=U(r,vec2(cy(q,.088,.125)*s,m)); r=U(r,vec2(min(cy(q-vec3(0.,.115,0.),.106,.020),min(cy(q+vec3(0.,.115,0.),.106,.026),cy(q-vec3(0.,.345,0.),.048,.022)))*s,3.)); r=U(r,vec2(cy(q-vec3(0.,.185,0.),.066,.050)*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.29,0.),.036,.10)*s,6.)); r=U(r,vec2(cy(q-vec3(0.,.012,0.),.0925,.016)*s,5.)); return U(r,vec2(cap(q,vec3(0.,-.14,0.),vec3(0.,-.21,0.),.070,.030)*s,6.)); }\nvec2 eng(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2(cy(q,.098,.085)*s,3.)); r=U(r,vec2(min(cy(q-vec3(0.,.045,0.),.112,.018),cy(q+vec3(0.,.070,0.),.112,.018))*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.14,0.),.082,.07)*s,6.)); return U(r,vec2((length(q+vec3(0.,.120,0.))-.078)*s,7.)); }\nvec2 core(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2((length(vec2(length(q.xy)-1.,q.z))-.24)*s,3.)); r=U(r,vec2((length(vec2(length(q.xy)-1.46,q.z+.18))-.17)*s,3.3)); return U(r,vec2((length(q*vec3(1.,1.,1.5)+vec3(0.,0.,.12))-.88)*.62*s,5.)); }\nvoid lac(vec3 c, vec3 p){ vec2 q=plate(p,.95), w=plate(p+vec3(0.,1.7,0.),2.3); float g=fb(p*6.); float d=n3(vec3(p.x*9.,p.y*2.2,3.)); alb=c*(.52+.52*q.y)*(.90+.20*w.y)*(.70+.50*g)*(.72+.50*d); alb*=(.30+.70*q.x)*mix(1.,.50+.50*w.x,step(.62,q.y)); float line=step(.86,q.y)*(1.-q.x); emi=GEM*.55*line; met=.30; rgh=.22+.16*g; }\nvoid mat(float m, vec3 p){ p.xz=rot(fr)*p.xz; float x=abs(p.x); emi=vec3(0.); glo=1.; float br=n3(vec3(p.x*46.,p.y*5.,p.z*20.));\n if(m<1.5) lac(lin(ca),p); else if(m<2.2) lac(lin(cb),p); else if(m<2.7) lac(CC,p); else if(m<3.15){ alb=vec3(.60,.645,.71)*(.62+.42*br); met=1.; rgh=.20+.10*br; } else if(m<3.5){ alb=GD*(.70+.40*br); met=1.; rgh=.17+.10*br; }\n else if(m<4.5) glass(GEM*.10); else if(m<5.5) lamp(GEM*.85); else if(m<6.5){ float s=smoothstep(.25,.45,abs(fract(p.y*17.)-.5)*2.); alb=vec3(.045,.050,.062)*(.45+1.1*s)*(.8+.5*br); met=.85; rgh=.34; } else lamp(JET); }\nvec2 map(vec3 p){ p.xz=rot(fr)*p.xz; p.x=abs(p.x); vec2 P=p.xy; vec2 r=vec2(pl(quad(P,vec2(-.03,.42),vec2(.215,.30),vec2(.265,-.36),vec2(-.03,-.56)),p.z-.02,.125),1.);\n r=U(r,vec2(pl(quad(P,vec2(-.03,.80),vec2(.080,.74),vec2(.170,.34),vec2(-.03,.28)),p.z-.045,.065),2.)); r=U(r,vec2(slab(quad(P,vec2(.090,.70),vec2(.150,.62),vec2(.245,.26),vec2(.170,.24)),p.z-.01,.070,.014),1.)); for(int i=0;i<3;i++){ float k=float(i); r=U(r,vec2(slab(max(abs(p.y-(.40-.095*k)+P.x*.55)-.024,P.x-.105-.012*k),p.z-.145,.018,.008),k==1.?2.:3.3)); }\n r=U(r,vec2(pl(quad(P,vec2(.115,.14),vec2(.205,.10),vec2(.235,-.24),vec2(.140,-.36)),p.z-.150,.020),2.)); r=core(r,p,vec3(0.,-.06,.160),.080); r=U(r,vec2(slab(quad(P,vec2(-.03,-.25),vec2(.105,-.28),vec2(.075,-.50),vec2(-.03,-.60)),p.z-.150,.022,.012),3.3)); r=U(r,vec2(ell(p-vec3(0.,.60,.120),vec3(.050,.120,.055)),4.));\n r=U(r,vec2(pl(quad(P,vec2(.24,.20),vec2(.74,.02),vec2(.80,-.26),vec2(.26,-.34)),p.z,.065),2.)); r=U(r,vec2(pl(quad(P,vec2(.33,.08),vec2(.64,-.02),vec2(.68,-.17),vec2(.35,-.21)),p.z-.080,.018),1.)); r=U(r,vec2(slab(quad(P,vec2(.30,-.32),vec2(.72,-.24),vec2(.58,-.58),vec2(.36,-.52)),p.z+.02,.045,.014),1.));\n r=U(r,vec2(pl(claw(P,vec2(.62,-.12),.36,.150,.02,1.55),p.z+.005,.055),1.)); r=U(r,vec2(pl(claw(P,vec2(.62,-.12),.36,.150,-.02,-1.75),p.z+.005,.055),1.)); r=U(r,vec2(slab(claw(P,vec2(.62,-.12),.490,.032,.0,1.25),p.z,.045,.010),3.)); r=U(r,vec2(slab(claw(P,vec2(.62,-.12),.490,.032,.0,-1.45),p.z,.045,.010),3.)); r=core(r,p,vec3(.985,-.12,.070),.040);\n r=gun(r,p,vec3(.355,.27,.055),1.05,2.); r=gun(r,p,vec3(.590,.18,.045),.92,1.); r=eng(r,p,vec3(0.,-.600,.02),1.10); r=eng(r,p,vec3(.245,-.560,.01),.95); r=eng(r,p,vec3(.480,-.540,0.),.72); return r; }\n","#define GEM vec3(1.45,.28,1.75)\n#define CC vec3(.10,.42,.34)\n#define GD vec3(.78,.74,.95)\n#define JET vec3(1.15,.45,1.8)\n\n#define CRAFT\n#define GLOSS\n#define TILT -.20\nfloat cy(vec3 p, float r, float h){ vec2 d=vec2(length(p.xz)-r,abs(p.y)-h); return min(max(d.x,d.y),0.)+length(max(d,0.))-.006; }\n// a curved blade: broad at angle a0, needle sharp at a1\nfloat claw(vec2 p, vec2 c, float R, float w, float a0, float a1){ vec2 q=p-c; float a=atan(q.y,q.x), m=(a0+a1)*.5; a=mod(a-m+3.14159,6.28318)-3.14159+m; float t=clamp((a-a0)/(a1-a0),0.,1.), k=mix(a0,a1,t); return length(q-R*vec2(cos(k),sin(k)))-w*pow(1.-t,.62)*(.62+.38*smoothstep(0.,.35,t)); }\n// an armour plate with a second, smaller plate on top\nfloat pl(float d, float z, float h){ return min(slab(d,z,h,.014),slab(d+.034,z-.022,h,.010)); }\nfloat fea(vec2 p, vec2 o, float a, float w, float l){ vec2 q=p-o; float c=cos(a), s=sin(a); q=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return quad(q,vec2(-w,0.),vec2(w,.04),vec2(w*.55,l*.82),vec2(-w*.45,l)); }\nvec2 gun(vec2 r, vec3 p, vec3 o, float s, float m){ vec3 q=(p-o)/s; if(length(q)>.75) return U(r,vec2((length(q)-.55)*s,m)); r=U(r,vec2(cy(q,.088,.125)*s,m)); r=U(r,vec2(min(cy(q-vec3(0.,.115,0.),.106,.020),min(cy(q+vec3(0.,.115,0.),.106,.026),cy(q-vec3(0.,.345,0.),.048,.022)))*s,3.)); r=U(r,vec2(cy(q-vec3(0.,.185,0.),.066,.050)*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.29,0.),.036,.10)*s,6.)); r=U(r,vec2(cy(q-vec3(0.,.012,0.),.0925,.016)*s,5.)); return U(r,vec2(cap(q,vec3(0.,-.14,0.),vec3(0.,-.21,0.),.070,.030)*s,6.)); }\nvec2 eng(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2(cy(q,.098,.085)*s,3.)); r=U(r,vec2(min(cy(q-vec3(0.,.045,0.),.112,.018),cy(q+vec3(0.,.070,0.),.112,.018))*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.14,0.),.082,.07)*s,6.)); return U(r,vec2((length(q+vec3(0.,.120,0.))-.078)*s,7.)); }\nvec2 core(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2((length(vec2(length(q.xy)-1.,q.z))-.24)*s,3.)); r=U(r,vec2((length(vec2(length(q.xy)-1.46,q.z+.18))-.17)*s,3.3)); return U(r,vec2((length(q*vec3(1.,1.,1.5)+vec3(0.,0.,.12))-.88)*.62*s,5.)); }\nvoid lac(vec3 c, vec3 p){ vec2 q=plate(p,.95), w=plate(p+vec3(0.,1.7,0.),2.3); float g=fb(p*6.); float d=n3(vec3(p.x*9.,p.y*2.2,3.)); alb=c*(.52+.52*q.y)*(.90+.20*w.y)*(.70+.50*g)*(.72+.50*d); alb*=(.30+.70*q.x)*mix(1.,.50+.50*w.x,step(.62,q.y)); float line=step(.86,q.y)*(1.-q.x); emi=GEM*.55*line; met=.30; rgh=.22+.16*g; }\nvoid mat(float m, vec3 p){ p.xz=rot(fr)*p.xz; float x=abs(p.x); emi=vec3(0.); glo=1.; float br=n3(vec3(p.x*46.,p.y*5.,p.z*20.));\n if(m<1.5) lac(lin(ca),p); else if(m<2.2) lac(lin(cb),p); else if(m<2.7) lac(CC,p); else if(m<3.15){ alb=vec3(.60,.645,.71)*(.62+.42*br); met=1.; rgh=.20+.10*br; } else if(m<3.5){ alb=GD*(.70+.40*br); met=1.; rgh=.17+.10*br; }\n else if(m<4.5) glass(GEM*.10); else if(m<5.5) lamp(GEM*.85); else if(m<6.5){ float s=smoothstep(.25,.45,abs(fract(p.y*17.)-.5)*2.); alb=vec3(.045,.050,.062)*(.45+1.1*s)*(.8+.5*br); met=.85; rgh=.34; } else lamp(JET); }\nvec2 map(vec3 p){ p.xz=rot(fr)*p.xz; p.x=abs(p.x); vec2 P=p.xy; vec2 r=vec2(pl(quad(P,vec2(-.03,.44),vec2(.145,.26),vec2(.200,-.26),vec2(-.03,-.54)),p.z-.02,.090),1.);\n r=U(r,vec2(pl(quad(P,vec2(-.03,.80),vec2(.045,.72),vec2(.110,.32),vec2(-.03,.26)),p.z-.045,.045),2.)); r=U(r,vec2(slab(claw(P,vec2(-.20,.48),.36,.058,-.75,.95),p.z-.01,.030,.012),3.)); r=core(r,p,vec3(0.,-.03,.130),.098); r=U(r,vec2(ell(p-vec3(0.,.42,.100),vec3(.042,.150,.055)),4.));\n r=U(r,vec2(slab(quad(P,vec2(.105,.20),vec2(.155,.17),vec2(.190,-.20),vec2(.150,-.30)),p.z-.112,.018,.010),2.)); r=U(r,vec2(slab(quad(P,vec2(-.03,-.22),vec2(.070,-.25),vec2(.040,-.52),vec2(-.03,-.60)),p.z-.115,.018,.010),3.3));\n r=U(r,vec2(pl(quad(P,vec2(.16,.12),vec2(.56,.08),vec2(.62,-.18),vec2(.18,-.30)),p.z,.048),1.)); r=U(r,vec2(slab(quad(P,vec2(.25,.03),vec2(.48,.01),vec2(.51,-.10),vec2(.27,-.17)),p.z-.062,.016,.010),2.)); r=U(r,vec2(slab(max(abs(P.y+.045+.05*P.x)-.012,abs(P.x-.38)-.10),p.z-.082,.010,.004),5.));\n r=U(r,vec2(pl(claw(P,vec2(.34,.30),.56,.150,-.95,1.10),p.z,.034),1.)); r=U(r,vec2(slab(claw(P,vec2(.34,.30),.680,.034,-.85,.95),p.z,.028,.008),3.)); r=U(r,vec2(slab(claw(P,vec2(.34,.30),.545,.046,-.80,.75),p.z-.034,.020,.008),2.)); r=U(r,vec2(slab(claw(P,vec2(.34,.30),.440,.012,-.70,.55),p.z-.01,.026,.004),5.));\n r=U(r,vec2(pl(claw(P,vec2(.30,-.22),.40,.115,.10,-1.65),p.z+.02,.028),2.4)); r=U(r,vec2(slab(claw(P,vec2(.30,-.22),.490,.026,.0,-1.45),p.z+.01,.026,.008),3.)); r=U(r,vec2(slab(fea(P,vec2(.21,-.30),2.95,.045,.52),p.z+.01,.022,.010),1.)); r=gun(r,p,vec3(.300,.21,.040),.80,2.); r=eng(r,p,vec3(.105,-.560,.01),.86); return r; }\n","#define GEM vec3(.10,1.45,1.35)\n#define CC vec3(.012,.075,.085)\n#define GD vec3(.95,.80,.36)\n#define JET vec3(.22,1.5,1.15)\n\n#define CRAFT\n#define GLOSS\n#define TILT -.20\nfloat cy(vec3 p, float r, float h){ vec2 d=vec2(length(p.xz)-r,abs(p.y)-h); return min(max(d.x,d.y),0.)+length(max(d,0.))-.006; }\n// a curved blade: broad at angle a0, needle sharp at a1\nfloat claw(vec2 p, vec2 c, float R, float w, float a0, float a1){ vec2 q=p-c; float a=atan(q.y,q.x), m=(a0+a1)*.5; a=mod(a-m+3.14159,6.28318)-3.14159+m; float t=clamp((a-a0)/(a1-a0),0.,1.), k=mix(a0,a1,t); return length(q-R*vec2(cos(k),sin(k)))-w*pow(1.-t,.62)*(.62+.38*smoothstep(0.,.35,t)); }\n// an armour plate with a second, smaller plate on top\nfloat pl(float d, float z, float h){ return min(slab(d,z,h,.014),slab(d+.034,z-.022,h,.010)); }\nfloat fea(vec2 p, vec2 o, float a, float w, float l){ vec2 q=p-o; float c=cos(a), s=sin(a); q=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return quad(q,vec2(-w,0.),vec2(w,.04),vec2(w*.55,l*.82),vec2(-w*.45,l)); }\nvec2 gun(vec2 r, vec3 p, vec3 o, float s, float m){ vec3 q=(p-o)/s; if(length(q)>.75) return U(r,vec2((length(q)-.55)*s,m)); r=U(r,vec2(cy(q,.088,.125)*s,m)); r=U(r,vec2(min(cy(q-vec3(0.,.115,0.),.106,.020),min(cy(q+vec3(0.,.115,0.),.106,.026),cy(q-vec3(0.,.345,0.),.048,.022)))*s,3.)); r=U(r,vec2(cy(q-vec3(0.,.185,0.),.066,.050)*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.29,0.),.036,.10)*s,6.)); r=U(r,vec2(cy(q-vec3(0.,.012,0.),.0925,.016)*s,5.)); return U(r,vec2(cap(q,vec3(0.,-.14,0.),vec3(0.,-.21,0.),.070,.030)*s,6.)); }\nvec2 eng(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2(cy(q,.098,.085)*s,3.)); r=U(r,vec2(min(cy(q-vec3(0.,.045,0.),.112,.018),cy(q+vec3(0.,.070,0.),.112,.018))*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.14,0.),.082,.07)*s,6.)); return U(r,vec2((length(q+vec3(0.,.120,0.))-.078)*s,7.)); }\nvec2 core(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2((length(vec2(length(q.xy)-1.,q.z))-.24)*s,3.)); r=U(r,vec2((length(vec2(length(q.xy)-1.46,q.z+.18))-.17)*s,3.3)); return U(r,vec2((length(q*vec3(1.,1.,1.5)+vec3(0.,0.,.12))-.88)*.62*s,5.)); }\nvoid lac(vec3 c, vec3 p){ vec2 q=plate(p,.95), w=plate(p+vec3(0.,1.7,0.),2.3); float g=fb(p*6.); float d=n3(vec3(p.x*9.,p.y*2.2,3.)); alb=c*(.52+.52*q.y)*(.90+.20*w.y)*(.70+.50*g)*(.72+.50*d); alb*=(.30+.70*q.x)*mix(1.,.50+.50*w.x,step(.62,q.y)); float line=step(.86,q.y)*(1.-q.x); emi=GEM*.55*line; met=.30; rgh=.22+.16*g; }\nvoid mat(float m, vec3 p){ p.xz=rot(fr)*p.xz; float x=abs(p.x); emi=vec3(0.); glo=1.; float br=n3(vec3(p.x*46.,p.y*5.,p.z*20.));\n if(m<1.5) lac(lin(ca),p); else if(m<2.2) lac(lin(cb),p); else if(m<2.7) lac(CC,p); else if(m<3.15){ alb=vec3(.60,.645,.71)*(.62+.42*br); met=1.; rgh=.20+.10*br; } else if(m<3.5){ alb=GD*(.70+.40*br); met=1.; rgh=.17+.10*br; }\n else if(m<4.5) glass(GEM*.10); else if(m<5.5) lamp(GEM*.85); else if(m<6.5){ float s=smoothstep(.25,.45,abs(fract(p.y*17.)-.5)*2.); alb=vec3(.045,.050,.062)*(.45+1.1*s)*(.8+.5*br); met=.85; rgh=.34; } else lamp(JET); }\nvec2 map(vec3 p){ p.xz=rot(fr)*p.xz; p.x=abs(p.x); vec2 P=p.xy, c=vec2(.70,-.88); float lens=max(length((P-vec2(0.,-.40))*vec2(.93,1.))-.99,.70-length(P-c)), th=.014+.050*max(0.,1.-p.x*1.05), z=p.z+.10*p.x*p.x, d=length(P-c);\n vec2 r=vec2(slab(lens,z,th,.018),1.); r=U(r,vec2(slab(max(lens+.060,max(.24-P.x,d-1.00)),z-th*.9,.018,.010),2.4)); r=U(r,vec2(slab(max(abs(lens+.030)-.017,-P.y-.42),z-th*.7,.020,.008),3.3)); for(int i=0;i<4;i++){ float k=float(i); r=U(r,vec2(slab(max(abs(d-.760-.075*k)-.012,max(lens+.075,.25-P.x)),z-th-.012,.012,.006),5.)); }\n r=U(r,vec2(pl(quad(P,vec2(-.03,.58),vec2(.150,.42),vec2(.225,-.20),vec2(-.03,-.54)),p.z-.045,.075),1.)); r=U(r,vec2(pl(quad(P,vec2(.085,.34),vec2(.140,.30),vec2(.180,-.14),vec2(.110,-.28)),p.z-.130,.016),2.)); r=U(r,vec2(slab(claw(P,vec2(.03,.66),.21,.070,-.85,1.45),p.z-.02,.035,.012),2.)); r=U(r,vec2(slab(claw(P,vec2(.03,.66),.262,.018,-.75,1.20),p.z-.03,.030,.006),3.3));\n r=core(r,p,vec3(0.,-.10,.140),.070); r=U(r,vec2(ell(p-vec3(0.,.30,.125),vec3(.062,.190,.060)),4.)); r=U(r,vec2(cap(p,vec3(0.,-.50,.02),vec3(0.,-1.08,0.),.052,.004),3.)); for(int i=0;i<4;i++){ float k=float(i); r=U(r,vec2(cy(p-vec3(0.,-.60-.10*k,.017),.056-.009*k,.012),3.3)); }\n r=gun(r,p,vec3(.310,.17,.055),.74,2.); r=eng(r,p,vec3(.150,-.505,.02),.86); return r; }\n","#define GEM vec3(1.9,.16,.42)\n#define CC vec3(.030,.030,.040)\n#define GD vec3(1.05,.72,.34)\n#define JET vec3(1.9,.35,.62)\n\n#define CRAFT\n#define GLOSS\n#define TILT -.20\nfloat cy(vec3 p, float r, float h){ vec2 d=vec2(length(p.xz)-r,abs(p.y)-h); return min(max(d.x,d.y),0.)+length(max(d,0.))-.006; }\n// a curved blade: broad at angle a0, needle sharp at a1\nfloat claw(vec2 p, vec2 c, float R, float w, float a0, float a1){ vec2 q=p-c; float a=atan(q.y,q.x), m=(a0+a1)*.5; a=mod(a-m+3.14159,6.28318)-3.14159+m; float t=clamp((a-a0)/(a1-a0),0.,1.), k=mix(a0,a1,t); return length(q-R*vec2(cos(k),sin(k)))-w*pow(1.-t,.62)*(.62+.38*smoothstep(0.,.35,t)); }\n// an armour plate with a second, smaller plate on top\nfloat pl(float d, float z, float h){ return min(slab(d,z,h,.014),slab(d+.034,z-.022,h,.010)); }\nfloat fea(vec2 p, vec2 o, float a, float w, float l){ vec2 q=p-o; float c=cos(a), s=sin(a); q=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return quad(q,vec2(-w,0.),vec2(w,.04),vec2(w*.55,l*.82),vec2(-w*.45,l)); }\nvec2 gun(vec2 r, vec3 p, vec3 o, float s, float m){ vec3 q=(p-o)/s; if(length(q)>.75) return U(r,vec2((length(q)-.55)*s,m)); r=U(r,vec2(cy(q,.088,.125)*s,m)); r=U(r,vec2(min(cy(q-vec3(0.,.115,0.),.106,.020),min(cy(q+vec3(0.,.115,0.),.106,.026),cy(q-vec3(0.,.345,0.),.048,.022)))*s,3.)); r=U(r,vec2(cy(q-vec3(0.,.185,0.),.066,.050)*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.29,0.),.036,.10)*s,6.)); r=U(r,vec2(cy(q-vec3(0.,.012,0.),.0925,.016)*s,5.)); return U(r,vec2(cap(q,vec3(0.,-.14,0.),vec3(0.,-.21,0.),.070,.030)*s,6.)); }\nvec2 eng(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2(cy(q,.098,.085)*s,3.)); r=U(r,vec2(min(cy(q-vec3(0.,.045,0.),.112,.018),cy(q+vec3(0.,.070,0.),.112,.018))*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.14,0.),.082,.07)*s,6.)); return U(r,vec2((length(q+vec3(0.,.120,0.))-.078)*s,7.)); }\nvec2 core(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2((length(vec2(length(q.xy)-1.,q.z))-.24)*s,3.)); r=U(r,vec2((length(vec2(length(q.xy)-1.46,q.z+.18))-.17)*s,3.3)); return U(r,vec2((length(q*vec3(1.,1.,1.5)+vec3(0.,0.,.12))-.88)*.62*s,5.)); }\nvoid lac(vec3 c, vec3 p){ vec2 q=plate(p,.95), w=plate(p+vec3(0.,1.7,0.),2.3); float g=fb(p*6.); float d=n3(vec3(p.x*9.,p.y*2.2,3.)); alb=c*(.52+.52*q.y)*(.90+.20*w.y)*(.70+.50*g)*(.72+.50*d); alb*=(.30+.70*q.x)*mix(1.,.50+.50*w.x,step(.62,q.y)); float line=step(.86,q.y)*(1.-q.x); emi=GEM*.55*line; met=.30; rgh=.22+.16*g; }\nvoid mat(float m, vec3 p){ p.xz=rot(fr)*p.xz; float x=abs(p.x); emi=vec3(0.); glo=1.; float br=n3(vec3(p.x*46.,p.y*5.,p.z*20.));\n if(m<1.5) lac(lin(ca),p); else if(m<2.2) lac(lin(cb),p); else if(m<2.7) lac(CC,p); else if(m<3.15){ alb=vec3(.60,.645,.71)*(.62+.42*br); met=1.; rgh=.20+.10*br; } else if(m<3.5){ alb=GD*(.70+.40*br); met=1.; rgh=.17+.10*br; }\n else if(m<4.5) glass(GEM*.10); else if(m<5.5) lamp(GEM*.85); else if(m<6.5){ float s=smoothstep(.25,.45,abs(fract(p.y*17.)-.5)*2.); alb=vec3(.045,.050,.062)*(.45+1.1*s)*(.8+.5*br); met=.85; rgh=.34; } else lamp(JET); }\nvec2 map(vec3 p){ p.xz=rot(fr)*p.xz; p.x=abs(p.x); vec2 P=p.xy; vec2 r=vec2(pl(quad(P,vec2(-.03,.38),vec2(.120,.26),vec2(.175,-.30),vec2(-.03,-.58)),p.z-.02,.085),1.);\n r=U(r,vec2(pl(quad(P,vec2(-.03,.62),vec2(.070,.56),vec2(.110,.24),vec2(-.03,.18)),p.z-.040,.050),2.4)); vec3 q=p-vec3(0.,.76,.035); r=U(r,vec2((q.x+abs(q.z)+abs(q.y-.02)*.21-.074)*.60,5.)); r=U(r,vec2(slab(claw(P,vec2(-.05,.62),.205,.052,-1.05,1.05),p.z-.02,.035,.012),3.)); r=U(r,vec2(slab(claw(P,vec2(-.03,.52),.150,.030,-1.0,.95),p.z-.055,.026,.008),3.3));\n r=U(r,vec2(ell(p-vec3(0.,.32,.105),vec3(.046,.165,.055)),4.)); r=core(r,p,vec3(0.,-.06,.125),.058); for(int i=0;i<4;i++){ float k=float(i); r=U(r,vec2(slab(max(abs(P.y+.20+.075*k-P.x*.5)-.020,P.x-.085+.012*k),p.z-.118,.016,.008),mod(k,2.)<.5?3.3:1.)); }\n r=U(r,vec2(pl(quad(P,vec2(.12,.06),vec2(.48,-.10),vec2(.54,-.32),vec2(.15,-.34)),p.z,.042),2.)); r=U(r,vec2(pl(claw(P,vec2(.24,.02),.52,.135,-.95,.62),p.z,.030),1.)); r=U(r,vec2(slab(claw(P,vec2(.24,.02),.635,.030,-.85,.50),p.z,.026,.008),3.)); r=U(r,vec2(slab(claw(P,vec2(.24,.02),.505,.034,-.80,.30),p.z-.030,.018,.008),2.4)); r=U(r,vec2(slab(claw(P,vec2(.20,.06),.34,.075,-.80,.95),p.z-.02,.022,.010),2.));\n for(int i=0;i<3;i++){ float k=float(i); r=U(r,vec2(slab(fea(P,vec2(.24+.13*k,-.27+.02*k),2.98-.24*k,.055-.008*k,.72-.16*k),p.z+.012*k,.020,.010),mod(k,2.)<.5?1.:3.)); } r=U(r,vec2(slab(fea(P,vec2(.245,-.30),2.98,.016,.58),p.z-.030,.010,.005),5.)); r=eng(r,p,vec3(0.,-.620,.02),1.06); return r; }\n","#define GEM vec3(1.9,.92,.08)\n#define CC vec3(.030,.028,.026)\n#define GD vec3(1.10,.74,.26)\n#define JET vec3(1.8,.85,.20)\n\n#define CRAFT\n#define GLOSS\n#define TILT -.20\nfloat cy(vec3 p, float r, float h){ vec2 d=vec2(length(p.xz)-r,abs(p.y)-h); return min(max(d.x,d.y),0.)+length(max(d,0.))-.006; }\n// a curved blade: broad at angle a0, needle sharp at a1\nfloat claw(vec2 p, vec2 c, float R, float w, float a0, float a1){ vec2 q=p-c; float a=atan(q.y,q.x), m=(a0+a1)*.5; a=mod(a-m+3.14159,6.28318)-3.14159+m; float t=clamp((a-a0)/(a1-a0),0.,1.), k=mix(a0,a1,t); return length(q-R*vec2(cos(k),sin(k)))-w*pow(1.-t,.62)*(.62+.38*smoothstep(0.,.35,t)); }\n// an armour plate with a second, smaller plate on top\nfloat pl(float d, float z, float h){ return min(slab(d,z,h,.014),slab(d+.034,z-.022,h,.010)); }\nfloat fea(vec2 p, vec2 o, float a, float w, float l){ vec2 q=p-o; float c=cos(a), s=sin(a); q=vec2(c*q.x-s*q.y,s*q.x+c*q.y); return quad(q,vec2(-w,0.),vec2(w,.04),vec2(w*.55,l*.82),vec2(-w*.45,l)); }\nvec2 gun(vec2 r, vec3 p, vec3 o, float s, float m){ vec3 q=(p-o)/s; if(length(q)>.75) return U(r,vec2((length(q)-.55)*s,m)); r=U(r,vec2(cy(q,.088,.125)*s,m)); r=U(r,vec2(min(cy(q-vec3(0.,.115,0.),.106,.020),min(cy(q+vec3(0.,.115,0.),.106,.026),cy(q-vec3(0.,.345,0.),.048,.022)))*s,3.)); r=U(r,vec2(cy(q-vec3(0.,.185,0.),.066,.050)*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.29,0.),.036,.10)*s,6.)); r=U(r,vec2(cy(q-vec3(0.,.012,0.),.0925,.016)*s,5.)); return U(r,vec2(cap(q,vec3(0.,-.14,0.),vec3(0.,-.21,0.),.070,.030)*s,6.)); }\nvec2 eng(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2(cy(q,.098,.085)*s,3.)); r=U(r,vec2(min(cy(q-vec3(0.,.045,0.),.112,.018),cy(q+vec3(0.,.070,0.),.112,.018))*s,3.3)); r=U(r,vec2(cy(q-vec3(0.,.14,0.),.082,.07)*s,6.)); return U(r,vec2((length(q+vec3(0.,.120,0.))-.078)*s,7.)); }\nvec2 core(vec2 r, vec3 p, vec3 o, float s){ vec3 q=(p-o)/s; r=U(r,vec2((length(vec2(length(q.xy)-1.,q.z))-.24)*s,3.)); r=U(r,vec2((length(vec2(length(q.xy)-1.46,q.z+.18))-.17)*s,3.3)); return U(r,vec2((length(q*vec3(1.,1.,1.5)+vec3(0.,0.,.12))-.88)*.62*s,5.)); }\nvoid lac(vec3 c, vec3 p){ vec2 q=plate(p,.95), w=plate(p+vec3(0.,1.7,0.),2.3); float g=fb(p*6.); float d=n3(vec3(p.x*9.,p.y*2.2,3.)); alb=c*(.52+.52*q.y)*(.90+.20*w.y)*(.70+.50*g)*(.72+.50*d); alb*=(.30+.70*q.x)*mix(1.,.50+.50*w.x,step(.62,q.y)); float line=step(.86,q.y)*(1.-q.x); emi=GEM*.55*line; met=.30; rgh=.22+.16*g; }\nvoid mat(float m, vec3 p){ p.xz=rot(fr)*p.xz; float x=abs(p.x); emi=vec3(0.); glo=1.; float br=n3(vec3(p.x*46.,p.y*5.,p.z*20.));\n if(m<1.5) lac(lin(ca),p); else if(m<2.2) lac(lin(cb),p); else if(m<2.7) lac(CC,p); else if(m<3.15){ alb=vec3(.60,.645,.71)*(.62+.42*br); met=1.; rgh=.20+.10*br; } else if(m<3.5){ alb=GD*(.70+.40*br); met=1.; rgh=.17+.10*br; }\n else if(m<4.5) glass(GEM*.10); else if(m<5.5) lamp(GEM*.85); else if(m<6.5){ float s=smoothstep(.25,.45,abs(fract(p.y*17.)-.5)*2.); alb=vec3(.045,.050,.062)*(.45+1.1*s)*(.8+.5*br); met=.85; rgh=.34; } else lamp(JET); }\nfloat hx(vec2 p){ p=abs(p); return max(p.x*.866+p.y*.5,p.y); }\nvec2 map(vec3 p){ p.xz=rot(fr)*p.xz; p.x=abs(p.x); vec2 P=p.xy, h=P-vec2(0.,.02), a=P-vec2(.62,.16), b=P-vec2(.62,-.34); vec2 r=vec2(pl(hx(h)-.40,p.z,.105),1.); r=U(r,vec2(slab(hx(h)-.300,p.z-.125,.035,.018),2.4)); r=U(r,vec2(slab(abs(hx(h)-.292)-.020,p.z-.155,.022,.008),3.3));\n r=U(r,vec2(pl(hx(a)-.235,p.z,.070),1.)); r=U(r,vec2(pl(hx(b)-.235,p.z,.070),1.)); r=U(r,vec2(min(slab(abs(hx(a)-.150)-.024,p.z-.100,.022,.010),slab(abs(hx(b)-.150)-.024,p.z-.100,.022,.010)),3.)); r=U(r,vec2(min(slab(hx(a)-.112,p.z-.090,.010,.006),slab(hx(b)-.112,p.z-.090,.010,.006)),5.)); r=U(r,vec2(min(slab(hx(a)-.050,p.z-.115,.018,.010),slab(hx(b)-.050,p.z-.115,.018,.010)),3.3));\n r=U(r,vec2(pl(hx(P-vec2(.30,-.57))-.170,p.z,.062),2.)); r=U(r,vec2(pl(hx(P-vec2(.965,-.09))-.125,p.z,.036),2.)); r=U(r,vec2(slab(hx(P-vec2(.965,-.09))-.045,p.z-.065,.014,.008),5.));\n r=U(r,vec2(min(slab(hx(h)-.062,p.z-.172,.016,.012),min(slab(hx(h-vec2(.136,.079))-.054,p.z-.168,.016,.012),min(slab(hx(h-vec2(.136,-.079))-.054,p.z-.168,.016,.012),slab(hx(vec2(h.x,abs(h.y)-.158))-.054,p.z-.168,.016,.012)))),5.));\n r=U(r,vec2(pl(quad(P,vec2(-.03,.74),vec2(.090,.66),vec2(.200,.36),vec2(-.03,.34)),p.z-.025,.060),2.)); r=U(r,vec2(ell(p-vec3(0.,.54,.110),vec3(.056,.125,.055)),4.)); r=U(r,vec2(slab(claw(P,vec2(.10,.66),.27,.080,-1.15,1.40),p.z-.01,.036,.014),1.)); r=U(r,vec2(slab(claw(P,vec2(.10,.66),.325,.022,-1.0,1.15),p.z-.01,.034,.008),3.));\n r=gun(r,p,vec3(.470,.40,.035),.74,2.); r=eng(r,p,vec3(0.,-.560,.02),1.05); r=eng(r,p,vec3(.300,-.760,0.),.84); r=eng(r,p,vec3(.620,-.620,0.),.70); return r; }\n"];
  Fleet.Model=["vec4 pic(vec2 q){ float a=abs(q.x), b=abs(q.y), r=length(q); float s=exp(-a*26./(1.08-min(1.,b)))*pow(max(0.,1.-b),1.6)+exp(-b*26./(1.08-min(1.,a)))*pow(max(0.,1.-a),1.6); vec2 d=vec2(q.x+q.y,q.x-q.y)*.7071; a=abs(d.x); b=abs(d.y); s+=.45*(exp(-a*44.)*pow(max(0.,1.-b*1.9),1.6)+exp(-b*44.)*pow(max(0.,1.-a*1.9),1.6)); return vec4(s+exp(-r*r*26.)*.9); }","vec4 pic(vec2 q){ float r=length(q); vec2 d=q/(r+1e-4); float v=n3(vec3(d*7.,fr*5.)), u=n3(vec3(d*21.,fr*9.)); float L=.20+1.5*v*v*v+.35*u*u; float s=pow(max(0.,1.-r/L),1.3)*(.25+1.9*u*u)*smoothstep(1.,.8,r); return vec4(s+exp(-r*r*16.)*1.1); }","vec4 pic(vec2 q){ float r=length(q)/.90; float fade=smoothstep(1.,.90,max(abs(q.x),abs(q.y)));\n if(r>1.) return fr>1.5?vec4(0.):vec4(vec3(.25,.62,1.2)*exp(-(r-1.)*26.)*.55*fade,0.);\n float z=sqrt(max(0.,1.-r*r)), f=pow(1.-z,2.1); vec3 n=vec3(q/.90,z); float a=atan(q.y,q.x);\n if(fr>1.5){ vec3 p=n*2.3; p+=.8*vec3(n3(p*1.4+3.),n3(p*1.4+9.),n3(p*1.4+17.)); float v=pow(1.-abs(2.*n3(p*1.7)-1.),16.), w=pow(1.-abs(2.*n3(p*3.3+5.)-1.),12.); return vec4(vec3(.35,.80,1.3)*(v+.45*w)*(.14+.95*f)*smoothstep(1.,.95,r),0.); }\n vec3 tint=mix(vec3(.28,.50,.86),vec3(.46,.60,.88),.5+.5*sin(a*2.+r*5.));\n vec3 c=vec3(.05,.15,.34)*.45+tint*f*.80+vec3(.70,.92,1.25)*exp(-abs(r-.978)*70.)*.55;\n vec3 L=normalize(vec3(-.52,.62,.60)); c+=vec3(1.)*pow(max(0.,dot(n,L)),70.)*.80+vec3(.7,.85,1.)*pow(max(0.,dot(n,L)),9.)*.16;\n c+=vec3(.65,.9,1.2)*smoothstep(.80,.88,r)*smoothstep(.96,.90,r)*pow(max(0.,dot(q/(length(q)+1e-4),vec2(.62,-.78))),5.)*.55;\n return vec4(c,.05+.26*f); }"];
  App.Home="";
  App.Soft=Col.Hex(10792630);
  App.Panel=Col.Hex(922393);
  Voxels.Lights=[];
  Voxels.Rock=new Sprite([["..###..",".####+.","###+###","##+####","#####+#",".+####.","..###.."]]);
  Voxels.Saucer=new Sprite([["......#####......","....##+++++##....","..#############..","##o##o##o##o##o##",".###############.","...###.....###..."]]);
  Voxels.Ship=new Sprite([Voxels.Mirror(["........#","........#",".......#+",".......#+","......##+","......#oo","......#oo","#.....#oo","#....####","##..##+##","##.###+##","#####++#+","########+","#+###.###","##.##.#+#","#...#..#."])]);
  Voxels.Boss=new Sprite([Voxels.Mirror(["...#...........","...##.....#####","....##..#######","....###########","..#############",".####+###+###oo","############ooo","############ooo","#############oo","####.##########","###..####.#####","##....##...####","#......#....##."])]);
}
