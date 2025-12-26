(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
var rect; // used to reference frame bounds
lib.ssMetadata = [
		{name:"无标题_4_atlas_", frames: [[0,0,337,147],[339,0,135,135]]}
];


// symbols:



(lib.CachedBmp_2 = function() {
	this.initialize(ss["无标题_4_atlas_"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_1 = function() {
	this.initialize(ss["无标题_4_atlas_"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.元件3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层_1
	this.instance = new lib.CachedBmp_2();
	this.instance.setTransform(-84.35,-36.65,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.元件3, rect = new cjs.Rectangle(-84.3,-36.6,168.5,73.5), [rect]);


(lib.元件1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层_1
	this.instance = new lib.CachedBmp_1();
	this.instance.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.元件1, rect = new cjs.Rectangle(0,0,67.5,67.5), [rect]);


// stage content:
(lib.无标题4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_32 = function() {
		/* 在此帧处停止
		时间轴将在插入此代码的帧处停止/暂停。
		也可用于停止/暂停影片剪辑的时间轴。
		*/
		
		this.stop();
		
		
		/* 单击以转到帧并播放
		单击指定的元件实例会将播放头移动到时间轴中的指定帧并继续从该帧回放。
		可在主时间轴或影片剪辑时间轴上使用。
		
		说明:
		1. 单击元件实例时，用希望播放头移动到的帧编号替换以下代码中的数字 5。
		2. EaselJS 中的帧编号从 0 开始而不是从 1 开始
		*/
		
		this.movieClip_1.addEventListener("click", fl_ClickToGoToAndPlayFromFrame_2.bind(this));
		
		function fl_ClickToGoToAndPlayFromFrame_2()
		{
			this.gotoAndPlay(35);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(32).call(this.frame_32).wait(14));

	// 图层_2
	this.movieClip_1 = new lib.元件3();
	this.movieClip_1.name = "movieClip_1";
	this.movieClip_1.setTransform(343.6,1212.9);

	this.timeline.addTween(cjs.Tween.get(this.movieClip_1).wait(46));

	// 图层_1
	this.instance = new lib.元件1();
	this.instance.setTransform(111.9,102.1,1,1,0,0,0,33.6,33.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:33.8,regY:33.8,x:242.9,y:124.4},0).wait(1).to({x:373.75,y:146.5},0).wait(1).to({x:504.6,y:168.65},0).wait(1).to({x:635.45,y:190.75},0).wait(1).to({x:561.2,y:212.85},0).wait(1).to({x:486.95,y:234.95},0).wait(1).to({x:412.7,y:257.1},0).wait(1).to({x:338.45,y:279.2},0).wait(1).to({x:264.2,y:301.3},0).wait(1).to({x:189.95,y:323.45},0).wait(1).to({x:115.7,y:345.55},0).wait(1).to({x:200,y:367.65},0).wait(1).to({x:284.25,y:389.8},0).wait(1).to({x:368.5,y:411.9},0).wait(1).to({x:452.75,y:434},0).wait(1).to({x:537,y:456.15},0).wait(1).to({x:621.3,y:478.25},0).wait(1).to({x:538.3,y:500.35},0).wait(1).to({x:455.3,y:522.5},0).wait(1).to({x:372.3,y:544.6},0).wait(1).to({x:289.3,y:566.7},0).wait(1).to({x:206.3,y:588.85},0).wait(1).to({x:123.3,y:610.95},0).wait(1).to({x:218.15,y:633.05},0).wait(1).to({x:313.05,y:655.2},0).wait(1).to({x:407.9,y:677.3},0).wait(1).to({x:502.75,y:699.45},0).wait(1).to({x:597.6,y:721.55},0).wait(1).to({x:527.15,y:743.65},0).wait(1).to({x:456.65,y:765.8},0).wait(1).to({x:386.15,y:787.9},0).wait(1).to({x:315.7,y:810},0).wait(1).to({x:245.2,y:832.15},0).wait(1).to({x:174.7,y:854.25},0).wait(1).to({x:104.25,y:876.35},0).wait(1).to({x:221.8,y:898.5},0).wait(1).to({x:339.35,y:920.6},0).wait(1).to({x:456.85,y:942.7},0).wait(1).to({x:574.4,y:964.85},0).wait(1).to({x:497.35,y:986.95},0).wait(1).to({x:420.3,y:1009.05},0).wait(1).to({x:343.25,y:1031.2},0).wait(1).to({x:266.2,y:1053.3},0).wait(1).to({x:189.15,y:1075.4},0).wait(1).to({x:112.1,y:1097.55},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(438.3,708.5,349.5,1181.3);
p.frameBounds = [rect, new cjs.Rectangle(569.1,730.6,218.7,1159.2), new cjs.Rectangle(619.3,752.7,168.5,1137.1), new cjs.Rectangle(619.3,774.9,279,1114.9), new cjs.Rectangle(619.3,797,409.9,1092.8), new cjs.Rectangle(619.3,819.1,335.7,1070.7), new cjs.Rectangle(619.3,841.2,261.4,1048.6), new cjs.Rectangle(619.3,863.3,187.1,1026.5), new cjs.Rectangle(619.3,885.4,168.5,1004.4), new cjs.Rectangle(590.4,907.5,197.4,982.3), new cjs.Rectangle(516.2,929.7,271.6,960.1), new cjs.Rectangle(441.9,951.8,345.9,938), new cjs.Rectangle(526.2,973.9,261.6,915.9), new cjs.Rectangle(610.5,996,177.3,893.8), new cjs.Rectangle(619.3,1018.1,168.5,871.7), new cjs.Rectangle(619.3,1040.2,227.2,849.6), new cjs.Rectangle(619.3,1062.4,311.5,827.4), new cjs.Rectangle(619.3,1084.5,395.8,805.3), new cjs.Rectangle(619.3,1106.6,312.8,783.2), new cjs.Rectangle(619.3,1128.7,229.8,761.1), new cjs.Rectangle(619.3,1150.8,168.5,739), new cjs.Rectangle(615.5,1172.9,172.3,716.9), new cjs.Rectangle(532.5,1195.1,255.3,694.7), new cjs.Rectangle(449.5,1217.2,338.3,672.6), new cjs.Rectangle(544.4,1239.3,243.4,650.5), new cjs.Rectangle(619.3,1261.4,168.5,628.4), new cjs.Rectangle(619.3,1283.5,182.4,606.3), new cjs.Rectangle(619.3,1305.7,277.2,584.1), new cjs.Rectangle(619.3,1327.8,372,562), new cjs.Rectangle(619.3,1349.9,301.6,539.9), new cjs.Rectangle(619.3,1372,231.1,517.8), new cjs.Rectangle(619.3,1394.1,168.5,495.7), new cjs.Rectangle(619.3,1416.2,168.5,473.6), new cjs.Rectangle(571.4,1438.4,216.4,451.4), new cjs.Rectangle(500.9,1460.5,286.9,429.3), new cjs.Rectangle(430.5,1482.6,357.3,407.2), new cjs.Rectangle(548,1504.7,239.8,385), new cjs.Rectangle(619.3,1526.8,168.5,363), new cjs.Rectangle(619.3,1548.9,231.3,340.9), new cjs.Rectangle(619.3,1571.1,348.9,318.7), new cjs.Rectangle(619.3,1593.2,271.8,296.6), new cjs.Rectangle(619.3,1615.3,194.8,274.5), new cjs.Rectangle(619.3,1637.4,168.5,252.4), new cjs.Rectangle(592.4,1659.5,195.4,230.3), new cjs.Rectangle(515.4,1681.6,272.4,208.2), new cjs.Rectangle(438.3,1703.8,349.5,186)];
// library properties:
lib.properties = {
	id: '7402FE9233458A45A4FF774DAEA6ACF6',
	width: 720,
	height: 1280,
	fps: 25,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/无标题_4_atlas_.png", id:"无标题_4_atlas_"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.StageGL();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['7402FE9233458A45A4FF774DAEA6ACF6'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}			
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;			
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});			
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;			
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;