const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.TiledBg,
		C3.Plugins.Sprite,
		C3.Behaviors.EightDir,
		C3.Behaviors.scrollto,
		C3.Behaviors.Pathfinding,
		C3.Behaviors.solid,
		C3.Behaviors.Bullet,
		C3.Plugins.Mouse,
		C3.Plugins.Audio,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.Sprite.Acts.SetTowardPosition,
		C3.Plugins.Mouse.Exps.X,
		C3.Plugins.Mouse.Exps.Y,
		C3.Plugins.Mouse.Cnds.OnClick,
		C3.Plugins.Sprite.Acts.Spawn,
		C3.Plugins.Audio.Acts.Play,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Cnds.Every,
		C3.Behaviors.Pathfinding.Acts.FindPath,
		C3.Plugins.Sprite.Exps.X,
		C3.Plugins.Sprite.Exps.Y,
		C3.Behaviors.Pathfinding.Cnds.OnPathFound,
		C3.Behaviors.Pathfinding.Acts.StartMoving,
		C3.Plugins.System.Acts.GoToLayout,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.Mouse.Cnds.OnObjectClicked,
		C3.Plugins.Mouse.Cnds.IsOverObject,
		C3.Plugins.Mouse.Acts.SetCursor2,
		C3.Plugins.Mouse.Cnds.IsButtonDown
	];
};
self.C3_JsPropNameTable = [
	{Ground: 0},
	{"8Direction": 0},
	{ScrollTo: 0},
	{Player: 0},
	{Pathfinding: 0},
	{Enemy: 0},
	{Solid: 0},
	{TiledBackground: 0},
	{Bullet: 0},
	{Mouse: 0},
	{Audio: 0},
	{bg: 0},
	{button: 0},
	{Sprite: 0},
	{lostBG: 0},
	{Sprite2: 0}
];

self.InstanceType = {
	Ground: class extends self.ITiledBackgroundInstance {},
	Player: class extends self.ISpriteInstance {},
	Enemy: class extends self.ISpriteInstance {},
	TiledBackground: class extends self.ITiledBackgroundInstance {},
	Bullet: class extends self.ISpriteInstance {},
	Mouse: class extends self.IInstance {},
	Audio: class extends self.IInstance {},
	bg: class extends self.ITiledBackgroundInstance {},
	button: class extends self.ISpriteInstance {},
	Sprite: class extends self.ISpriteInstance {},
	lostBG: class extends self.ITiledBackgroundInstance {},
	Sprite2: class extends self.ISpriteInstance {}
}