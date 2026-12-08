(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"gra1752p7BettyVillalobos2026_atlas_1", frames: [[556,0,350,350],[908,0,350,350],[1260,0,350,350],[1612,0,350,350],[556,352,350,350],[0,556,415,259],[908,352,350,350],[1260,352,350,350],[0,0,554,554],[1612,352,350,350]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.Bee = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Buttefly1 = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Butterfly2 = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Flowerclosed = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Floweropen = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.garden = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.Gardenflowers = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.Sparkles = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.windmillBlades = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.WindmillBody = function() {
	this.initialize(ss["gra1752p7BettyVillalobos2026_atlas_1"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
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


(lib.Tween2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.windmillBlades();
	this.instance.setTransform(146.05,121.6,0.5083,0.4608,177.5918);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-146,-133.4,292.1,266.9);


(lib.Tween1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.windmillBlades();
	this.instance.setTransform(146.05,121.6,0.5083,0.4608,177.5918);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-146,-133.4,292.1,266.9);


(lib.TextPulse = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Flowerclosed();
	this.instance.setTransform(-38.9,-138.25,0.6172,0.6052,0,32.7272,27.0756);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.4,-138.2,306.9,276.5);


(lib.SparkleGlow = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Sparkles();
	this.instance.setTransform(-48.75,-146.55,0.624,0.624,26.6008);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-146.5,-146.5,293.1,293.1);


(lib.MagicalFlowerOpen = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Floweropen();
	this.instance.setTransform(-66.45,-138.25,0.667,0.6183,0,23.6954,19.6147);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.MagicalFlowerOpen, new cjs.Rectangle(-153.4,-138.2,306.9,276.5), null);


(lib.ClickFlowerText = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#62158D").s().p("AgWBZQgGgFAAgHQABgHAFgGQAGgFAJAAQAIAAAEAEQAFAFABAIQAAAIgGAEQgFAFgIABQgJAAgFgFgAgSAqIARiGIAeAAIgRCGg");
	this.shape.setTransform(189,-3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#62158D").s().p("AAQA3IAIhBQAAgHgDgEQgDgFgIAAQgKABgJAKQgIALgCAQIgFArIgiAAIANhoIAfAAIAAAPQAHgJAKgFQALgGAOAAQAPAAAIAJQAJAIgBAOIgKBOg");
	this.shape_1.setTransform(178.8857,0.5);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#62158D").s().p("AgZBQIANhoIAgAAIgMBogAgFgxQgFgEAAgIQAAgIAFgFQAFgFAIAAQAHAAAFAEQAGAEAAAHQAAAIgFAGQgGAFgIAAQgHAAgFgEg");
	this.shape_2.setTransform(168.8,-2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#62158D").s().p("AgjBOQgKgDgGgEIgOgLIAWgWQAIAGAHAEQAIAEAMAAQAKAAAIgGQAJgHABgLIABgOQgFAIgJAEQgJAGgMAAQgPgBgLgGQgMgHgHgMQgGgMAAgQQAAgOAHgNQAHgOANgJQAOgIAUgBQAMAAAKAEQAJAEAFAGIADgJIAfAAIgOBuQgCAPgJAKQgIALgOAGQgOAFgQABQgOAAgKgEgAgRgxQgHAFgEAHQgDAHAAAIQAAAMAHAIQAIAGAOAAQAHAAAHgEQAHgDAGgIIADgaQgDgHgHgFQgHgFgKAAQgKABgIAEg");
	this.shape_3.setTransform(157.425,3.15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#62158D").s().p("AgrAqQgPgNABgbQAAgNAGgNQAGgOAPgJQANgIAVAAQAVAAAPAMQAPAMAEAeIhOATQAEAFAGADQAGACAGAAQAHAAALgGIAMAaQgIAEgJACQgKACgHAAQgaAAgQgOgAgRgVQgHAIAAAMIAAABIAvgNQgCgHgFgEQgGgFgHAAQgNAAgHAIg");
	this.shape_4.setTransform(143.35,0.65);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#62158D").s().p("AgPBdQgIgEgGgGIgCAKIghAAIAXi8IAhAAIgLBcQAHgGAJgDQAIgEALAAQAOAAALAGQALAGAGALQAHAMAAARQAAAQgIAOQgIAOgOAIQgOAIgSAAQgKAAgIgDgAgLAOQgHAEgEAIIgEAYQAIASASAAQAJAAAIgFQAHgEADgHQAEgHAAgHQAAgNgHgIQgIgIgMAAQgIAAgHAFg");
	this.shape_5.setTransform(129.175,-3.325);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#62158D").s().p("AgcAyQgNgFgJgMQgJgLAAgSQAAgNAHgOQAGgOAOgJQAOgJAVAAQAOAAANAGQANAGAJAMQAIALAAAQQAAAMgGAOQgFAOgOAKQgOAKgWAAQgNAAgOgGgAgNgXQgGAFgDAHQgDAHAAAHQAAAOAIAGQAIAGAJAAQANAAAGgKQAHgKAAgLQAAgPgIgFQgIgGgJAAQgIAAgGAFg");
	this.shape_6.setTransform(107.475,0.675);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#62158D").s().p("AgfBMIAJhOIgQAAIADgbIAQAAIAGgtIAgAAIgFAtIAZAAIgDAbIgZAAIgKBOg");
	this.shape_7.setTransform(96.375,-1.55);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#62158D").s().p("AgqA3IANhoIAdAAIAAAXQAEgIAJgHQAHgHAIgDQAJgDAGAAIgGAiIgDgBQgLAAgIAFQgIAGgGAIQgDAHgBAJIgGApg");
	this.shape_8.setTransform(79.45,0.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#62158D").s().p("AgrAqQgOgNAAgbQgBgNAHgNQAHgOAOgJQAOgIATAAQAWAAAPAMQAPAMAEAeIhNATQADAFAGADQAGACAFAAQAIAAAKgGIANAaQgJAEgIACQgKACgGAAQgbAAgQgOgAgRgVQgHAIAAAMIAAABIAvgNQgCgHgFgEQgGgFgIAAQgNAAgGAIg");
	this.shape_9.setTransform(67.55,0.65);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#62158D").s().p("AATA2IgYhDIgmBCIgCAAIghhqIAgAAIAOArIATgfIgFgMIAcAAIAOAtIAXgtIAgAAIg6Brg");
	this.shape_10.setTransform(53.1,0.875);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#62158D").s().p("AgcAyQgNgFgJgMQgJgLAAgSQAAgNAHgOQAGgOAOgJQAOgJAVAAQAOAAANAGQANAGAJAMQAIALAAAQQAAAMgGAOQgFAOgOAKQgOAKgWAAQgNAAgOgGgAgNgXQgGAFgDAHQgDAHAAAHQAAAOAIAGQAIAGAJAAQANAAAGgKQAHgKAAgLQAAgPgIgFQgIgGgJAAQgIAAgGAFg");
	this.shape_11.setTransform(37.475,0.675);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#62158D").s().p("AgbBfIAXi9IAgAAIgXC9g");
	this.shape_12.setTransform(27.725,-3.475);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#62158D").s().p("AgsBeIAKhLIgSAAIAEgdIARAAIAFglQACgVAOgNQANgMAWAAQAHAAAIACQAIACAFAEIgRAZQgEgGgHAAQgHAAgGAFQgFAFgBAKIgEAkIAgAAIgEAdIgfAAIgJBLg");
	this.shape_13.setTransform(19.825,-3.425);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#62158D").s().p("AgbBfIAXi9IAgAAIgXC9g");
	this.shape_14.setTransform(3.275,-3.475);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#62158D").s().p("AgUA4QgLAAgKgGQgJgGgGgMQgHgLAAgQQAAgPAIgOQAIgOANgJQAOgIAQAAQANAAAIAEQAIAEAEAIIAEgLIAfAAIgMBoIgiAAIABgNQgQAPgWAAIgBAAgAgPgYQgHAFgDAHQgDAHAAAGQAAANAHAIQAIAHAMAAQAGAAAGgEQAHgEAEgIIAEgYQgCgIgGgFQgHgEgKAAQgJAAgHAEg");
	this.shape_15.setTransform(-8.15,0.6258);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#62158D").s().p("AgTAzQgNgFgJgLQgKgLAAgTQAAgOAHgNQAGgOAOgKQANgIASAAQAcAAARAQIgTAUQgKgIgOgBQgHAAgFAEQgHAEgDAHQgEAHAAAIQAAAKAIAIQAHAHAMAAQAJAAAHgFIAPAWQgHAFgKACQgLADgJAAQgKAAgNgEg");
	this.shape_16.setTransform(-20.975,0.8);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#62158D").s().p("AgZBQIANhoIAhAAIgOBogAgEgxQgGgEAAgIQAAgIAGgFQAEgFAIAAQAHAAAGAEQAFAEAAAHQAAAIgFAGQgGAFgIAAQgHAAgEgEg");
	this.shape_17.setTransform(-30.15,-2);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#62158D").s().p("AgjBOQgKgDgGgEIgOgLIAWgWQAIAGAHAEQAIAEAMAAQAKAAAIgGQAJgHABgLIABgOQgFAIgJAEQgJAGgMAAQgPgBgLgGQgMgHgHgMQgGgMAAgQQAAgOAHgNQAHgOANgJQAOgIAUgBQAMAAAKAEQAJAEAFAGIADgJIAfAAIgOBuQgCAPgJAKQgIALgOAGQgOAFgQABQgOAAgKgEgAgRgxQgHAFgEAHQgDAHAAAIQAAAMAHAIQAIAGAOAAQAHAAAHgEQAHgDAGgIIADgaQgDgHgHgFQgHgFgKAAQgKABgIAEg");
	this.shape_18.setTransform(-41.525,3.15);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#62158D").s().p("AgUA4QgKAAgKgGQgKgGgHgMQgGgLAAgQQAAgPAIgOQAHgOAOgJQANgIARAAQANAAAIAEQAIAEAFAIIADgLIAfAAIgNBoIghAAIACgNQgRAPgWAAIgBAAgAgPgYQgHAFgDAHQgDAHAAAGQAAANAHAIQAHAHANAAQAGAAAHgEQAGgEAEgIIAEgYQgCgIgGgFQgHgEgJAAQgKAAgHAEg");
	this.shape_19.setTransform(-56.6,0.6258);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#62158D").s().p("AAwA3IAIhAIAAgFQAAgFgCgDQgCgDgFAAQgMAAgIALQgIAMgCAOIgFArIghAAIAIhAIABgEQAAgFgDgDQgCgEgFAAQgMAAgIALQgIALgBAOIgGAsIghAAIANhoIAeAAIAAAQQAQgVAZAAQAaAAADAUQAIgJAKgFQAKgGAKAAQAOAAAIAIQAIAHAAAMIAAAEIgKBOg");
	this.shape_20.setTransform(-74.375,0.5);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#62158D").s().p("AgrAqQgPgNABgbQAAgNAGgNQAGgOAPgJQANgIAVAAQAVAAAPAMQAPAMAEAeIhOATQAEAFAGADQAGACAGAAQAHAAALgGIAMAaQgJAEgIACQgKACgHAAQgaAAgQgOgAgRgVQgHAIAAAMIAAABIAvgNQgCgHgFgEQgGgFgHAAQgOAAgGAIg");
	this.shape_21.setTransform(-98.3,0.65);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#62158D").s().p("AAQBfIAIhCQABgQgPAAQgKAAgJALQgIALgCARIgFArIgiAAIAXi9IAhAAIgMBjQAHgIAKgGQALgFAOAAQAPAAAIAJQAJAHgBAOIgKBPg");
	this.shape_22.setTransform(-112.3643,-3.475);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#62158D").s().p("AgfBMIAJhOIgQAAIADgbIAQAAIAGgtIAgAAIgFAtIAZAAIgDAbIgZAAIgKBOg");
	this.shape_23.setTransform(-123.575,-1.55);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#62158D").s().p("AALBfIgTgsIgKAHIgFAlIghAAIAXi9IAhAAIgOB2IA2gkIARARIgoAcIAiA+g");
	this.shape_24.setTransform(-142.275,-3.475);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#62158D").s().p("AgTAzQgNgFgJgLQgKgLAAgTQAAgOAHgNQAGgOAOgKQANgIASAAQAcAAARAQIgTAUQgKgIgOgBQgHAAgFAEQgHAEgDAHQgEAHAAAIQAAAKAIAIQAHAHAMAAQAJAAAHgFIAPAWQgHAFgKACQgLADgJAAQgKAAgNgEg");
	this.shape_25.setTransform(-154.625,0.8);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#62158D").s().p("AgZBQIANhoIAhAAIgOBogAgEgxQgGgEAAgIQAAgIAGgFQAEgFAIAAQAHAAAGAEQAFAEAAAHQAAAIgFAGQgGAFgIAAQgHAAgEgEg");
	this.shape_26.setTransform(-163.8,-2);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#62158D").s().p("AgbBfIAXi9IAgAAIgXC9g");
	this.shape_27.setTransform(-170.375,-3.475);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#62158D").s().p("AgdBSQgTgHgNgTQgNgSAAgdQAAgaAKgXQAKgWAUgOQAVgOAdABQASAAAQAFQAOAFALAIIgSAhQgIgHgKgGQgKgFgNAAQgQAAgLAIQgMAIgHAOQgHAPAAARQAAAXANAOQANAOAWAAQANAAAJgDIAQgJIALAgQgHAFgNAEQgOAEgQABQgUAAgTgJg");
	this.shape_28.setTransform(-182,-2.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClickFlowerText, new cjs.Rectangle(-193.1,-14,386.29999999999995,28), null);


(lib.ButterflyPink = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Buttefly1();
	this.instance.setTransform(-78.45,-78.45,0.4484,0.4484);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ButterflyPink, new cjs.Rectangle(-78.4,-78.4,156.9,156.9), null);


(lib.ButterflyOrange = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Butterfly2();
	this.instance.setTransform(-61.95,-61.95,0.354,0.354);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ButterflyOrange, new cjs.Rectangle(-61.9,-61.9,123.9,123.9), null);


(lib.BeeFlying = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bee();
	this.instance.setTransform(-78.05,-82.85,0.446,0.4734);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.BeeFlying, new cjs.Rectangle(-78,-82.8,156.1,165.7), null);


(lib.WindmillRotation = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Tween2("synched",0);

	this.instance_1 = new lib.Tween1("synched",0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},95).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,rotation:360},95).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-190,-190,380.1,380.1);


(lib.MagicalSparkles = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.SparkleGlow("synched",0);
	this.instance.alpha = 0.1992;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},14).to({alpha:0.1992},15).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-146.5,-146.5,293.1,293.1);


(lib.MagicalFlower = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.clickText_mc = new lib.TextPulse("synched",0);
	this.clickText_mc.name = "clickText_mc";

	this.instance = new lib.TextPulse("synched",0);
	this.instance.setTransform(0,0,1.1,1.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.clickText_mc).to({_off:true,scaleX:1.1,scaleY:1.1},14).wait(16));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:false},14).to({scaleX:1,scaleY:1},15).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-168.7,-152,337.6,304.1);


// stage content:
(lib.gra1752p7BettyVillalobos2026 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,120];
	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		var root = this;
		
		root.flowerOpen_mc.visible = false;
		root.flowerClosed_mc.visible = true;
		root.sparkles_mc.visible = false;
		
		stage.enableMouseOver(20);
		
		var hit = new createjs.Shape();
		hit.graphics.beginFill("#000000")
		.drawRect(-150, -135, 300, 270);
		
		root.flowerClosed_mc.hitArea = hit;
		root.flowerClosed_mc.cursor = "pointer";
		root.flowerClosed_mc.mouseChildren = false;
		
		root.flowerClosed_mc.on("click", function() {
		    root.flowerClosed_mc.visible = false;
		    root.flowerOpen_mc.visible = true;
		    root.sparkles_mc.visible = true;
		    root.sparkles_mc.gotoAndPlay(0);
		    root.play();
		});
	}
	this.frame_1 = function() {
		playSound("mixkitmagicallighttransition2583wav");
	}
	this.frame_120 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(119).call(this.frame_120).wait(1));

	// Layer_32
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#62158D").s().p("AA4DUQgXgfAAguQAAgWAFgXIARhQIAOhAQAHgiAAgTQAAgwgiAAQgZAAgSAYQgTAZgLAmIhBEwIiJAAIBlnaICIAAIgKAyQAvg1BAAAQAxAAAcAaQAcAbAAA2QAAAagHAjQgFAggOAxIgNA6QgHAeAAAOQAAATAJAKQAJALAUAAQAXAAAJgGQgFAwgeAZQgdAZgpAAQgyAAgXgeg");
	this.shape.setTransform(436.175,245.375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(121));

	// Layer_31
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#62158D").s().p("AilDQQgngkAAhPQAAhCAahNQAahOA6g6QA5g6BZAAQBoAAAABbQAAA2geAsQgeAtgzAaQgwAbg6AEIgCAmQAAAvAQAQQAQARAjAAQA0AAAkgYQAkgXAtgxIAgAAQhqCwiaAAQhGAAgoglgAgGiGQghA7gOBMQAigBAfgWQAhgYATgiQATgjAAgnQAAgngYAAQgiAAgfA7g");
	this.shape_1.setTransform(399.175,245.125);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(121));

	// Layer_30
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#62158D").s().p("AjuEqQglglABhOQAAhHAbhOQAchLA4g2QA3g2BOAAQAmAAASANQAUANAAAXIAAADIAujbICMgTIhtIBQgDAPAAAPQgBATAKAIQAIAIAVAAQAbAAATgWQAVgYALgmIAnAAQg5CriFAAQgngBgYgUQgYgVgFgoQgZAmgjAZQgjAZguAAQg2AAgkgmgAhFguQgfAtgRA9QgRA9AAAwQAAAvAOAOQAOANAUAAQAWAAAYgVQAXgUAIglIAAgGIAujYQgJghgdgBQgmAAgeAtg");
	this.shape_2.setTransform(356.4,236.05);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(121));

	// Layer_29
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#62158D").s().p("AjKDuIBlnbICIAAIgNA8QAhgdAagPQAagQAeAAQAfABARAUQASAVAAAeQAAAcgSAUQgSAVghAAQgVAAgHgKQgHgKgDgTQgDgMgDgGQgDgGgIABQgUgBgNAJQgMAGgYAWIhLFog");
	this.shape_3.setTransform(311.025,245.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(121));

	// Layer_28
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#62158D").s().p("AAVDcQgXgXgFgqQgbAngjAYQgiAZguAAQg2AAgkgmQgkgkAAhPQAAhGAchNQAbhNA5g2QA3g2BNAAQAmAAATANQATANAAAXIAAAGIALgyICIAAIhEFCQgEAPAAAPQAAApAnAAQAbAAATgZQAUgZALgnIAoAAQgkBngzAkQg0Alg0AAQgoAAgYgXgAhGiLQgfAtgQA+QgSA/ABAtQgBAwAOANQAOANAUAAQAXAAAYgWQAYgXAIgmIAtjWQAAgNgKgLQgJgMgTAAQgmAAgfAsg");
	this.shape_4.setTransform(270.75,245.325);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(121));

	// Layer_27
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#62158D").s().p("AiqGmQgqgjAAg6QAAgkARgfQARgeAdgSQAegRAjAAQAkAAAWASQAXASAAAdQAAAYgLAMQgJgLgOgHQgOgGgRAAQgdAAgSATQgSATAAAeQAAAeASATQARATAbAAQAhAAAYgdQAYgfALg4IAwjSIgEAAQgaAkgkATQgkATgsAAQg3AAgpgeQgqgdgXg3QgWg2AAhIQAAhoAuhWQAuhWBPgxQBQgyBfAAQBRAAAvAjQAvAkAAA8QAAAogUAaQgVAZggAAQgSAAgPgIQgQgIgKgOQARgMAMgYQALgaAAgZQAAgdgQgPQgRgQgeAAQg3AAgzAxQgzAxgfBPQggBPAABWQAABHAXAlQAXAlArAAQAyAAAng2QAog1AYhoIBwABIhGE+QgeCOg4BCQg3BDhYAAQhFAAgqgkg");
	this.shape_5.setTransform(217.375,242.875);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(121));

	// Layer_26
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#62158D").s().p("AhiDgQgXgUAAgfQAAgdAOgRQAOgSAXgLQAbgMAigKIAHgdQgiAmgtAAQgfAAgUgUQgTgTAAgnQAAgQAFgZIAtjRIBdAAIgvDdIgCAQQAAAcAUAAQASAAANgPQANgQAHgZIAsjRIBeAAIhPF4QgNA/ghAYQggAYgnAAQgfAAgXgUgAhCB8QgUAQAAAYQABAIAHAHQAJAHAJAAQAMAAALgMQAKgMAGgbIAHgmQggAKgUARg");
	this.shape_6.setTransform(541.4,168.175);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(121));

	// Layer_25
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#62158D").s().p("AjsExQgXgUAAgfQAAgbAPgTQAOgSAXgLQAWgKAngMIBOlyQANg/AhgYQAfgYAoAAQApAAAkALQAsAOAzAUIhHFRQgDALAAAKQAAANAGAFQAGAGAPAAQATAAAQgQQARgRAGgYIAcAAQgYBGgmAZQglAZgmAAQgfAAgTgUQgTgTAAgnQAAgRAFgZIBDk+QgLgFgRgDQgQgDgJAAQgOAAgMALQgMALgGAeIgOBFIA8AAIgFAaIg9AAIhJFeQgNA/ghAYQggAYgoAAQgeAAgYgUgAjMDNQgTAPAAAZQAAAIAIAHQAIAHAKAAQAMAAAKgMQALgLAFgcIAIgmQgjAMgSAPg");
	this.shape_7.setTransform(503.475,160.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_7).wait(121));

	// Layer_24
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#62158D").s().p("AiKCjIBFlEIBdAAIgJAnQAWgSASgLQASgLAVABQAVgBAMAOQAMAPAAAUQAAASgNAPQgMAOgWAAQgPAAgEgGQgFgHgDgNIgEgNQgCgDgFAAQgNgBgKAGQgMAIgMALIgzD3g");
	this.shape_8.setTransform(478.075,160.05);

	this.timeline.addTween(cjs.Tween.get(this.shape_8).wait(121));

	// Layer_23
	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#62158D").s().p("AhwCOQgbgZAAg1QAAgsASg2QARg2AngnQAognA8AAQBIAAAAA+QAAAlgVAeQgUAegjASQghATgnACIgCAaQAAAfALANQALALAYAAQAjAAAZgQQAagRAdghIAWAAQhIB4hqAAQgwAAgagZgAgEhbQgXApgKAzQAZgBAUgPQAWgPANgYQAOgYAAgbQAAgbgQAAQgYAAgVApg");
	this.shape_9.setTransform(454.85,159.925);

	this.timeline.addTween(cjs.Tween.get(this.shape_9).wait(121));

	// Layer_22
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#62158D").s().p("AhSDEQgUgTAAgnQAAgPAGgbIAmi2IgVAAIAFgaIAWAAIAThaIBfgNIgWBnIAnAAIgFAaIgnAAIgpDCQgCAKAAALQAAANAGAFQAEAGAQAAQASAAARgQQAPgQAIgZIAbAAQgYBGgmAZQgkAZgmAAQgeAAgTgUg");
	this.shape_10.setTransform(434.1,155.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(121));

	// Layer_21
	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#62158D").s().p("AhSDEQgUgTAAgnQAAgPAFgbIAoi2IgWAAIAFgaIAVAAIAUhaIBfgNIgWBnIAnAAIgFAaIgnAAIgpDCQgCAKAAALQAAANAGAFQAFAGAPAAQASAAARgQQAPgQAIgZIAbAAQgYBGglAZQgmAZglAAQgfAAgSgUg");
	this.shape_11.setTransform(416.75,155.075);

	this.timeline.addTween(cjs.Tween.get(this.shape_11).wait(121));

	// Layer_20
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#62158D").s().p("AAFCVQgPgQgEgeQgVAjgZANQgXANgbAAQgfAAgTgTQgTgTAAgoQAAgRAFgZIAsjPIBeAAIgvDcQgCAIAAAKQAAAaATAAQASAAAOgPQANgQAHgaIAsjPIBdAAIgvDcQgCALAAAJQAAAOAGAFQAGAFAOAAQATAAANgPQANgQAIgaIAbAAQgYBGgjAZQgjAZgkAAQgcAAgRgPg");
	this.shape_12.setTransform(391.675,160.225);

	this.timeline.addTween(cjs.Tween.get(this.shape_12).wait(121));

	// Layer_19
	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#62158D").s().p("AAGDuQgTgKAAgbQAAgQAJgWQALAOAKAFQAJAFAMAAQAhAAAQglQAQgkAAgsQAAhSg+AAQgTAAgLACIg0D4IheAAIBZmcIBfgNIgfCQIAEAAQAZAAAVgQQAXgRAMgXQANgZAAgYQAAgegVgUQgWgVgrAAQgnAAglASQgmASgYAkQgYAkAAAyQAAAZAFAJIAEALQghAAgTgOQgRgPAAgfQAAgtAhgnQAigoA2gYQA3gYA7AAQAuAAAfAOQAfAOAPAYQAPAXAAAcQAAAegRAcQgRAcgfARQAoAIASAcQATAdAAAnQAAAkgOAtQgOArggAgQggAfgyAAQgbAAgSgLg");
	this.shape_13.setTransform(352.575,152.475);

	this.timeline.addTween(cjs.Tween.get(this.shape_13).wait(121));

	// Layer_18
	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#62158D").s().p("AhCDSQgSgTgBgoQAAgRAGgZIBFlFIBfgNIhKFeQgDALAAAIQAAAaAaAAQAMAAAKgEQgDAhgVARQgUASgbAAQgfAAgUgUg");
	this.shape_14.setTransform(312.85,153.65);

	this.timeline.addTween(cjs.Tween.get(this.shape_14).wait(121));

	// Layer_17
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#62158D").s().p("AAOCXQgPgPgDgdQgUAbgWAPQgXARggAAQgmAAgYgZQgZgZAAg2QAAgwATg1QAUg0AmglQAmglA0AAQAaAAANAJQANAJAAAPIAAAFIAHgiIBeAAIgvDbQgDALAAAKQAAAcAbAAQATAAAMgRQANgPAJgdIAbAAQgYBHgkAYQgiAZglAAQgbAAgRgPgAgvhfQgWAggLApQgMArAAAgQAAAfAKAKQAKAJANAAQAQAAAQgPQAQgQAGgaIAeiSQAAgIgGgIQgHgJgNABQgaAAgUAdg");
	this.shape_15.setTransform(288.775,160.05);

	this.timeline.addTween(cjs.Tween.get(this.shape_15).wait(121));

	// Layer_16
	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#62158D").s().p("AhxCOQgagZAAg1QAAgtASg1QARg2AognQAngnA8AAQAnAAARARQAQAQAAAbQAAAWgKANQgKAMgOAAQgMAAgMgIQAJgVgBgRQAAgMgEgIQgEgHgKAAQgTAAgTAgQgUAhgMAsQgMAsAAAlQAAAfALANQALALAYAAQAjAAAZgQQAZgRAeghIAWAAQhIB4hqAAQgwAAgbgZg");
	this.shape_16.setTransform(258.95,159.925);

	this.timeline.addTween(cjs.Tween.get(this.shape_16).wait(121));

	// Layer_15
	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#62158D").s().p("AhSDWQgUgTAAgoQAAgOAFgcIAsjPIBdAAIguDcQgDAKAAAKQABAOAGAFQAFAFAOABQAUAAAQgQQAQgQAHgaIAbAAQgYBHglAZQgmAZglAAQgfAAgSgUgAgZiQQgOgPAAgVQAAgWAOgPQAPgQAVABQAVgBAPAQQAQAQAAAVQAAAUgQAQQgOAOgWAAQgVAAgPgOg");
	this.shape_17.setTransform(238.2,153.3);

	this.timeline.addTween(cjs.Tween.get(this.shape_17).wait(121));

	// Layer_14
	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#62158D").s().p("AhuDlQgVgPAAggQAAgkAegXQAegXAugOIAIgjQghAkguAAQgkAAgZgZQgZgZABg2QgBgxAUg0QARgzAngmQAngmA0ABQAagBANAKQANAKAAAOIAAAEIAHgiIBdAAIhAEtQAggLATgVQASgUANgpIAbAAQgQA6gfAbQgeAaglAKIgKAvQgOA/gfAYQgfAYgogBQgfAAgVgQgAhgCtQABAJAGAGQAGAGAKABQALgBAKgPQALgPAFgbIAEgTQg/AYgBAfgAgqiuQgUAggMApQgMAsAAAfQAAAfAKAKQAJAIAOABQAPAAAPgOQAQgMAGgYIAgiaQAAgIgGgIQgHgIgNAAQgZAAgWAeg");
	this.shape_18.setTransform(212.9,168);

	this.timeline.addTween(cjs.Tween.get(this.shape_18).wait(121));

	// Layer_13
	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#62158D").s().p("AAOCXQgPgOgEgeQgTAagWAQQgXARggAAQgmAAgYgZQgZgZAAg2QAAgwATg1QAUg0AmglQAmglA0AAQAaAAANAJQANAJAAAPIAAAFIAHgiIBeAAIgvDbQgDALAAAKQAAAcAbAAQASAAANgRQANgPAJgdIAbAAQgYBGgkAZQgiAZglAAQgbAAgRgPgAgvhfQgWAggLApQgMArAAAgQAAAgAKAJQAKAJANAAQAQAAAQgPQAQgQAGgaIAeiSQAAgIgGgIQgHgJgNABQgaAAgUAdg");
	this.shape_19.setTransform(179.325,160.05);

	this.timeline.addTween(cjs.Tween.get(this.shape_19).wait(121));

	// Layer_12
	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#62158D").s().p("ABND0IAqkjIh5EjIhZAAIANklIhsElIg1AAICmm+QgyAQgbAmQgbAlAAA3QAAAZAFAJQAEAJAAACQhGAAAAg7QAAgoAggpQAegpAxgZQAwgaAwAAQAYAAAZAJIgPFWICPlWIBdAAIhEHeg");
	this.shape_20.setTransform(138.45,151.925);

	this.timeline.addTween(cjs.Tween.get(this.shape_20).wait(121));

	// titleText
	this.instance = new lib.ClickFlowerText();
	this.instance.setTransform(333.1,348.55);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#62158D").s().p("AgPAQQgFgFAAgIQAAgJAHgIQAIgHAIAAQAHAAAFAGQAHAGAAAIQAAAJgIAHQgHAHgJAAQgHAAgGgGg");
	this.shape_21.setTransform(544.4,312.125);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#62158D").s().p("Ag1A1QgUgRAAgiQABgQAIgQQAIgRASgLQARgLAaAAQAbAAASAOQATAPAEAmIhhAYQAFAHAIADQAHADAHAAQAKAAANgIIAPAhQgLAFgLACQgLADgIAAQgiAAgTgRgAgVgaQgJAKAAAOIAAABIA6gPQgCgKgHgFQgHgGgJAAQgQAAgIALg");
	this.shape_22.setTransform(533.4,307.625);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#62158D").s().p("Ag1BFIAQiCIAlAAIAAAdQAFgLAKgIQAKgJALgEQAKgEAIAAIgHAqIgGAAQgMAAgKAGQgLAHgGAKQgGAKgBAKIgGA0g");
	this.shape_23.setTransform(519.275,307.425);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#62158D").s().p("Ag9A7QgKgKAAgQIAAgEIAMhhIAqAAIgKBSQgBAJAEAFQADAFAKAAQAMAAAKgOQAKgNADgUIAGg2IAqAAIgQCCIgmAAIAAgUQgJAMgNAIQgNAHgRAAQgQAAgLgKg");
	this.shape_24.setTransform(503.95,308.075);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#62158D").s().p("AgnBeIAMhiIgVAAIAEggIAUAAIAHg5IApAAIgHA5IAgAAIgEAgIgfAAIgNBig");
	this.shape_25.setTransform(489.75,304.875);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#62158D").s().p("AgaBGQgNAAgMgHQgNgIgIgOQgHgPAAgUQAAgSAKgSQAJgRARgLQARgLAVAAQAQAAAKAFQAJAFAHAKIAEgOIAnAAIgQCCIgqAAIACgQQgVATgcAAIgBAAgAgTgeQgJAGgDAJQgEAJgBAHQABAQAIAKQAKAKAPAAQAIAAAIgFQAIgFAGgKIAEgfQgDgKgHgGQgIgFgMAAQgNAAgIAFg");
	this.shape_26.setTransform(473.85,307.5756);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#62158D").s().p("AATBFIAKhSQABgJgEgFQgEgFgKAAQgNAAgLAOQgKANgCAUIgHA2IgqAAIAQiCIAmAAIABATQAIgMANgHQAOgHARAAQATAAALALQALALgCASIgMBhg");
	this.shape_27.setTransform(455.609,307.425);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#62158D").s().p("Ag3B2IAMhfIgXAAIAFgkIAWAAIAGgtQADgbARgQQARgQAbAAQAJAAAKADQAJACAIAGIgWAeQgFgGgJgBQgJAAgHAHQgGAGgBANIgFAsIAnAAIgFAkIgnAAIgLBfg");
	this.shape_28.setTransform(432.9,302.5);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#62158D").s().p("AgjA/QgRgHgLgOQgLgPAAgVQAAgRAIgRQAIgSARgMQASgLAaAAQASAAAQAHQARAIAKAPQALAOAAAUQAAAPgHARQgIASgRANQgRAMgcAAQgQAAgRgHgAgRgdQgHAGgEAJQgDAJAAAIQAAASAJAIQAKAHAMAAQAQAAAIgNQAIgMAAgOQAAgSgKgHQgKgHgLAAQgKAAgIAGg");
	this.shape_29.setTransform(416.275,307.625);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#62158D").s().p("AgYBAQgQgGgMgOQgMgOAAgYQAAgSAIgRQAIgRARgLQARgLAXAAQAjAAAVAUIgYAaQgNgLgQAAQgJgBgIAFQgHAFgFAJQgEAIgBAKQAAANAKAKQAJAJAPAAQAMAAAJgGIARAcQgIAGgMADQgOADgMAAQgNAAgPgFg");
	this.shape_30.setTransform(391.7,307.8);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#62158D").s().p("AggBkIAQiCIApAAIgQCCgAgGg9QgHgGAAgJQAAgKAHgHQAGgGAKAAQAJAAAHAEQAHAFAAALQAAAJgHAGQgHAHgKAAQgJAAgGgEg");
	this.shape_31.setTransform(380.225,304.3);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#62158D").s().p("AgsBiQgMgEgIgFIgRgNIAcgdQAJAJAKAEQAJAFAQAAQAMAAAKgIQALgIABgOIACgRQgHAKgLAGQgLAFgPAAQgTAAgOgIQgPgIgIgPQgJgPAAgVQAAgQAJgRQAJgRARgMQASgLAYAAQAPAAAMAFQAMAEAGAIIAEgKIAnAAIgRCJQgCASgMAOQgLANgRAHQgSAHgTAAQgSAAgNgEgAgVg9QgJAGgEAJQgFAJAAAJQAAAQAKAJQAJAIARAAQAKAAAJgFQAJgEAGgKIAEggQgDgKgJgFQgJgGgNAAQgMAAgKAGg");
	this.shape_32.setTransform(365.975,310.725);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#62158D").s().p("AgaBGQgNAAgMgHQgMgIgJgOQgHgPAAgUQAAgSAJgSQAKgRARgLQAQgLAWAAQAQAAAKAFQAJAFAGAKIAFgOIAnAAIgQCCIgqAAIACgQQgVATgcAAIgBAAgAgTgeQgJAGgDAJQgFAJAAAHQABAQAIAKQAKAKAPAAQAIAAAIgFQAIgFAGgKIAEgfQgDgKgHgGQgJgFgMAAQgMAAgIAFg");
	this.shape_33.setTransform(347.2,307.5756);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#62158D").s().p("AA8BFIAKhQIAAgGQAAgHgCgEQgDgDgGgBQgQAAgJAPQgKAOgDASIgGA2IgpAAIAJhQIABgFQAAgHgDgEQgDgEgGgBQgOAAgLAPQgKAOgBARIgHA3IgqAAIAPiCIAnAAIAAAUQATgbAgAAQAgAAAEAaQAKgMANgHQAMgHAMAAQATAAAKAJQAKAKAAAPIAAAFIgNBig");
	this.shape_34.setTransform(324.95,307.425);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#62158D").s().p("Ag1A1QgUgRAAgiQAAgQAJgQQAIgRASgLQARgLAaAAQAbAAASAOQATAPAEAmIhgAYQAEAHAIADQAHADAHAAQAKAAAMgIIAQAhQgLAFgLACQgKADgKAAQghAAgTgRgAgVgaQgJAKAAAOIAAABIA6gPQgCgKgHgFQgHgGgJAAQgQAAgIALg");
	this.shape_35.setTransform(295,307.625);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#62158D").s().p("AATB2IAKhSQABgTgSAAQgNAAgLANQgKAOgCAVIgHA1IgqAAIAdjrIApAAIgPB7QAJgKAMgHQAOgHARAAQATAAALALQALAKgCARIgMBig");
	this.shape_36.setTransform(277.409,302.475);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#62158D").s().p("AgnBeIAMhiIgVAAIAEggIAUAAIAHg5IApAAIgHA5IAgAAIgEAgIgfAAIgNBig");
	this.shape_37.setTransform(263.4,304.875);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#62158D").s().p("Ag1BFIAQiCIAlAAIAAAdQAFgLAKgIQAKgJALgEQAKgEAIAAIgHAqIgGAAQgMAAgKAGQgLAHgGAKQgGAKgBAKIgGA0g");
	this.shape_38.setTransform(242.225,307.425);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#62158D").s().p("Ag1A1QgUgRABgiQAAgQAIgQQAIgRASgLQARgLAaAAQAbAAASAOQASAPAFAmIhhAYQAFAHAIADQAHADAHAAQAKAAANgIIAPAhQgKAFgMACQgKADgJAAQgiAAgTgRgAgVgaQgJAKAAAOIAAABIA6gPQgCgKgHgFQgGgGgKAAQgQAAgIALg");
	this.shape_39.setTransform(227.3,307.625);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#62158D").s().p("AgNBDIg/iFIAyAAIAXA/IAig/IAuAAIhZCFg");
	this.shape_40.setTransform(211.5,307.875);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#62158D").s().p("AgjA/QgRgHgLgOQgLgPAAgVQAAgRAIgRQAIgSARgMQASgLAaAAQASAAAQAHQARAIAKAPQALAOAAAUQAAAPgHARQgIASgRANQgRAMgcAAQgQAAgRgHgAgRgdQgHAGgEAJQgDAJAAAIQAAASAJAIQAKAHAMAAQAQAAAIgNQAIgMAAgOQAAgSgKgHQgKgHgLAAQgKAAgIAGg");
	this.shape_41.setTransform(194.275,307.625);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#62158D").s().p("AgZBAQgPgGgMgOQgMgOAAgYQAAgSAJgRQAHgRARgLQARgLAXAAQAjAAAVAUIgYAaQgMgLgSAAQgIgBgIAFQgHAFgFAJQgFAIABAKQgBANAKAKQAKAJAOAAQAMAAAJgGIASAcQgJAGgNADQgNADgLAAQgNAAgRgFg");
	this.shape_42.setTransform(178.7,307.8);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#62158D").s().p("AggBBQgQgGgLgOIAUgWQAKAMAJADQAJADAHAAQAIAAADgDQADgDAAgFQAAgFgFgDIgNgHIgHgCQgPgGgGgIQgIgKABgMQAAgKAEgKQAEgKAMgIQAMgIASAAQAPAAAOAEQANAEALAKIgTAXQgNgNgPAAQgHAAgEAEQgDADABAFQgBAFAEADIAPAHIAJADQAaALAAAVQAAANgGALQgHALgMAHQgNAHgSAAQgNAAgQgFg");
	this.shape_43.setTransform(164.1,307.575);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#62158D").s().p("AggBkIAQiCIApAAIgQCCgAgGg9QgHgGAAgJQAAgKAHgHQAGgGAKAAQAJAAAHAEQAHAFAAALQAAAJgHAGQgHAHgKAAQgJAAgGgEg");
	this.shape_44.setTransform(153.825,304.3);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#62158D").s().p("AhkBuIAbjbIBNAAQAiAAAWANQAVANAKAWQAKAXAAAaIgBAQQgEAggQAYQgRAZgZANQgZANgagBgAgzBFIAjAAQAdgBAUgRQATgRAEghIAAgLQAAgWgJgMQgJgOgNgEQgNgFgMgBIgiAAg");
	this.shape_45.setTransform(138.225,303.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.instance}]}).wait(121));

	// sparkles
	this.sparkles_mc = new lib.MagicalSparkles();
	this.sparkles_mc.name = "sparkles_mc";
	this.sparkles_mc.setTransform(267.75,645.6);

	this.timeline.addTween(cjs.Tween.get(this.sparkles_mc).wait(121));

	// bee
	this.instance_1 = new lib.BeeFlying();
	this.instance_1.setTransform(868.8,866.55);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({guide:{path:[868.8,866.5,847,834.3,825.2,802.1,819.2,802.1,813.2,802.1,806.2,791.1,799.1,780.1,772.1,746.1,745.1,712.1,687.1,712.1,629,712.1,565.7,744.7,494.1,755.2,458.9,760.4,422.9,759.8,348.1,758.6,278.8,750.4,270.9,749.5,266.8,752.4,265.5,763.7,270.7,768.5,241.5,779.9,212.2,791.3]}},119).to({x:226.25,y:799.7},1).wait(1));

	// gardenFlowers
	this.instance_2 = new lib.Gardenflowers();
	this.instance_2.setTransform(0,649,3.9028,1.0864);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(121));

	// flowerclosed
	this.flowerClosed_mc = new lib.MagicalFlower();
	this.flowerClosed_mc.name = "flowerClosed_mc";
	this.flowerClosed_mc.setTransform(185.75,830.8);

	this.timeline.addTween(cjs.Tween.get(this.flowerClosed_mc).wait(121));

	// floweropen
	this.flowerOpen_mc = new lib.MagicalFlowerOpen();
	this.flowerOpen_mc.name = "flowerOpen_mc";
	this.flowerOpen_mc.setTransform(185.75,830.8);

	this.timeline.addTween(cjs.Tween.get(this.flowerOpen_mc).wait(121));

	// butterfly2
	this.instance_3 = new lib.ButterflyOrange();
	this.instance_3.setTransform(136.45,559.25);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({guide:{path:[136.5,559.3,152.6,504.9,196.7,464.1,231.4,432.1,275.1,422.3,351.6,405,426.9,427.4,493.9,447.3,556.9,476.1,562.9,485.1,568.9,494.1,612.9,513.5,653.5,549.2,739,624.1,851.1,621.2,860.9,620.9,869.5,614,956.7,543.8,1022.8,450.9,1112.2,325.2,1233.8,239.1,1248.1,229,1267.3,229.3,1269.3,229.4,1271.4,229.4]}},120).wait(1));

	// butterfly1
	this.instance_4 = new lib.ButterflyPink();
	this.instance_4.setTransform(518.55,677.75);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({guide:{path:[518.5,677.8,507.5,668.4,496.5,659,464.3,621.9,491,585.6,554.9,550.9,624.4,524,694.2,497,721.9,430.5,751,360.5,684.2,338.6,625.3,319.2,548.7,323.9,434.7,325.6,311.4,321.9,236.3,319.7,161.2,319.9,115.2,320.1,69.1,320.2,80.2,318.2,81.2,318.2,78.9,313,74.2,309.3]}},119).wait(2));

	// Windmillblade
	this.instance_5 = new lib.WindmillRotation();
	this.instance_5.setTransform(1149.7,576.65);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(121));

	// Windmill
	this.instance_6 = new lib.WindmillBody();
	this.instance_6.setTransform(967,558,1.0469,1.2941);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(121));

	// Backghround
	this.instance_7 = new lib.garden();
	this.instance_7.setTransform(0,-9,3.2916,3.9884);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(121));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(678.3,503,687.7,526.3);
// library properties:
lib.properties = {
	id: '3E25977C8F5E4872A6E3071832C695BE',
	width: 1366,
	height: 1024,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/gra1752p7BettyVillalobos2026_atlas_1.png", id:"gra1752p7BettyVillalobos2026_atlas_1"},
		{src:"sounds/mixkitmagicallighttransition2583wav.mp3", id:"mixkitmagicallighttransition2583wav"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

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
an.compositions['3E25977C8F5E4872A6E3071832C695BE'] = {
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
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;