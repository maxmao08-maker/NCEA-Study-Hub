// Version 1 uses a permutation of 12-bit seeds. Each numeric tuple occurs once
// per template. Changing the seed mapping or wording requires a new version.
const variationCount = 4096;
const directions = ["left","right"];
const objects = ["lab trolley","robot cart","model train","test vehicle"];
const surveys = [
  ["ferry crossings","late","Island","Harbour"],
  ["parcel deliveries","delayed","East","West"],
  ["team bookings","cancelled","Indoor","Outdoor"],
  ["library loans","overdue","Fiction","Travel"]
];
const signValue = n => n>0 ? "+"+n : String(n);
const pilotTemplates = {
  "qs-102":{
    standard:"91267", unit:"%", difficulty:"Core",
    concept:"A conditional percentage uses the size of the specified group as its denominator. Multiplying by 100 expresses its fraction per hundred.",
    mistake:"Using all journeys instead of the selected group changes the question.",
    technique:"Label the group before substituting values. Convert to a percentage only once.",
    related:"Relative frequency, complements and row totals in a two-way table.",
    build(take,scene){
      const [event,outcome,a,b]=surveys[scene];
      const count=7+take(64), total=80+take(64), other=total+17;
      return {
        parameters:{count,total,other},
        prompt:`The ${a} group recorded ${total} ${event}, of which ${count} were ${outcome}. The ${b} group recorded ${other} ${event}. What percentage of the ${a} group’s ${event} were ${outcome}?`,
        numerator:100*count, denominator:total,
        steps:[`Restrict the sample to ${a}. Its total is ${total}, including the ${count} that were ${outcome}.`,
          `The fraction is ${count}/${total}. Multiply by 100 to get ${100*count}/${total} percent.`],
        mistake:`Do not use ${total+other} as the denominator. That would include the ${b} group.`
      };
    }
  },
  "qs-103":{
    standard:"91267",unit:"ratio as a number",difficulty:"Applied",
    concept:"Relative risk divides two event proportions. A ratio above 1 means the event is more frequent in the first group.",
    mistake:"Reversing the two risks gives the reciprocal. Subtracting them gives a risk difference.",
    technique:"Write the two fractions with group labels. Keep them exact until the final division.",
    related:"Conditional probability, relative frequency and the distinction between association and causation.",
    build(take,scene){
      const [event,outcome,a,b]=surveys[scene];
      const x=18+take(4), y=7+take(4), n=60+take(16), m=80+take(16);
      return {
        parameters:{x,y,n,m},
        prompt:`Of ${n} ${event} in the ${a} group, ${x} were ${outcome}. In the ${b} group, ${y} of ${m} were ${outcome}. Find the relative risk of being ${outcome} for ${a} compared with ${b}.`,
        numerator:x*m,denominator:n*y,
        steps:[`The observed risk in ${a} is ${x}/${n}. In ${b} it is ${y}/${m}.`,
          `Use ${b} as the baseline. Divide (${x}/${n}) by (${y}/${m}) to get (${x} × ${m})/(${n} × ${y}) = ${x*m}/${n*y}.`]
      };
    }
  },
  "qs-121":{
    standard:"91171", unit:"kg·m/s", difficulty:"Core",
    concept:"Momentum is a vector. In one dimension its sign follows the velocity because mass is positive.",
    mistake:"Speed alone loses the direction. A leftward object has negative momentum when right is positive.",
    technique:"Choose a positive direction first. Write the signed velocity before multiplying by the mass.",
    related:"Vector signs, impulse and conservation of momentum.",
    build(take,scene){
      const mass=2+take(32), speed=11+take(64), dir=take(2);
      const velocity=dir?speed:-speed;
      return {
        parameters:{mass:mass/10,velocity:velocity/10},
        prompt:`A ${mass/10} kg ${objects[scene]} travels ${directions[dir]} at ${speed/10} m/s. Take right as positive. Find its signed momentum.`,
        numerator:mass*velocity,denominator:100,
        steps:[`Motion to the ${directions[dir]} gives v = ${signValue(velocity/10)} m/s.`,
          `Apply p = mv. Multiply ${mass/10} kg by (${signValue(velocity/10)} m/s).`]
      };
    }
  },
  "qs-123":{
    standard:"91171",unit:"N",difficulty:"Applied",
    concept:"Average net force equals the change in momentum divided by elapsed time. A slowing object experiences a net force opposite its motion.",
    mistake:"Use final velocity minus initial velocity. Dividing the final momentum alone by time ignores the starting momentum.",
    technique:"Write Δp with its sign and divide by the interval in seconds. Check the force points against the initial motion.",
    related:"Impulse, Newton’s second law and the area under a force–time graph.",
    build(take,scene){
      const mass=5+take(16), initial=9+take(8), final=1+take(8), time=2+take(4);
      const direction=scene%2?1:-1;
      const u=initial*direction,v=final*direction,change=v-u;
      return {
        parameters:{mass:mass/10,u,v,time:time/10},
        prompt:`A ${mass/10} kg ${objects[scene]} slows from ${signValue(u)} m/s to ${signValue(v)} m/s in ${time/10} s. Take right as positive. Find the signed average net horizontal force.`,
        numerator:mass*change, denominator:time,
        steps:[`Δv = (${signValue(v)}) − (${signValue(u)}) = ${signValue(change)} m/s.`,
          `Δp = mΔv = ${mass/10} × (${change}) = ${mass*change/10} kg·m/s.`,
          `Divide the momentum change by the time. F = ${mass*change/10} ÷ ${time/10}.`]
      };
    }
  }
};

function makeVariant(originalId,seed){
  const template=pilotTemplates[originalId];
  const base=questionBank.find(q=>q.id===originalId);
  if(!base || !template || base.level!==2 || base.type!=="calculation" ||
     base.standard!==template.standard || base.unit!==template.unit || base.difficulty!==template.difficulty)
    throw new RangeError("Unsupported template");
  if(!Number.isInteger(seed)||seed<0||seed>=variationCount) throw new RangeError("Invalid seed");
  // Odd multiplier guarantees a full cycle modulo 4096. Mixed-radix digits
  // select values from disjoint, valid ranges without retrying or clipping.
  let code=(seed*2531+1379)%variationCount;
  const take=radix=>{
    const digit=code%radix;
    code=Math.floor(code/radix);
    return digit;
  };
  const scene=seed%4;
  const data=template.build(take,scene);
  const {numerator,denominator,parameters}=data;
  if(code || !Number.isSafeInteger(numerator) || !numerator ||
     !Number.isSafeInteger(denominator) || denominator<=0) throw new RangeError("Invalid parameters");
  // Round exact rational magnitudes to the nearest hundredth, ties away from zero.
  const answer=Math.sign(numerator)*Math.floor((200*Math.abs(numerator)+denominator)/(2*denominator))/100;
  const suffix=base.unit==="%"?"%":base.unit==="ratio as a number"?"":" "+base.unit;
  const result=answer.toFixed(2)+suffix;
  return {...base,id:originalId+"-v1-"+seed,originalId,seed,scene,parameters,
    context:"",reviewStatus:"internally-checked",answer,tolerance:0.005,
    prompt:data.prompt+" Give your answer to two decimal places.",
    steps:[...data.steps,"To two decimal places, the answer is "+result+"."],
    mistake:data.mistake||template.mistake};
}

function checkPilotNumber(q,value){
  const match=value.trim().replace("−","-").match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(.*)$/);
  if(!match) return null;
  const unit=match[2].replace(/\s+/g,"");
  const accepted={"%":["%"],"ratio as a number":[],"N":["N"],"kg·m/s":["kg·m/s","kg*m/s","kgm/s","kgms^-1","kgms⁻¹","N·s","Ns"]};
  if(unit && !accepted[q.unit].includes(unit)) return null;
  const number=Number(match[1]);
  if(!Number.isFinite(number)) return null;
  // A half-step boundary belongs to the result farther from zero.
  const delta=Math.abs(number-q.answer), limit=q.tolerance??1e-9;
  if(q.tolerance && Math.abs(delta-limit)<1e-12) return Math.abs(number)<Math.abs(q.answer);
  return delta<limit;
}
