let Engine = Matter.Engine;
let World = Matter.World;
let Bodies = Matter.Bodies;

let engine, world;
let groundBody, dropBall, alarmBox;

function initPhysics() {
  engine = Engine.create();
  world = engine.world;

  groundBody = Bodies.rectangle(400, 380, 810, 60, { isStatic: true });
  World.add(world, groundBody);

  dropBall = Bodies.circle(300, 0, 20);
  World.add(world, dropBall);

  alarmBox = Bodies.rectangle(400, 300, 80, 100, { isStatic: true });
  World.add(world, alarmBox);
}

function checkCollision() {
  let dx = dropBall.position.x - alarmBox.position.x;
  let dy = dropBall.position.y - alarmBox.position.y;
  let d = Math.sqrt(dx * dx + dy * dy);
  return d < 80;
}

function runPhysics() {
  Engine.update(engine);
}
