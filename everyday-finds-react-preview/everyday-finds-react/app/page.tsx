const basics = [
 {image:'plan',title:'Plan Ahead',description:'Build a simple meal plan and shopping list.'},
 {image:'budget',title:'Budget Basics',description:'Use practical habits to keep grocery spending on track.'},
 {image:'check',title:'Easy Checklists',description:'Stay organized with simple, reusable lists.'},
];
const tips = [
 {image:'fruit',title:'Keep It Simple',description:'Pick versatile, everyday items.'},
 {image:'pantry',title:'Use Your Pantry',description:'Build meals with what you already have.'},
 {image:'bag',title:'Shop Smart',description:'Choose fresh, seasonal items when possible.'},
];
type Tip = typeof basics[number];
function TipCard({item}: {item: Tip}) {
 return <article className="tip-card"><img className="tip-icon" src={`/art/${item.image}.webp`} alt=""/><div className="tip-copy"><h3>{item.title}</h3><p>{item.description}</p></div></article>;
}
export default function Page() {
 return <div className="page"><div className="shape red"/><div className="shape green-right"/><div className="shape green-bottom"/><div className="shape yellow"/>
 <header><img className="brand" src="/art/brand.webp" alt="Everyday Finds"/></header>
 <main><section className="hero"><div className="hero-copy"><h1>Simple grocery tips for <mark>smarter</mark> weekly shopping.</h1><p className="intro">Helpful planning ideas, pantry habits, and budgeting basics for everyday grocery trips.</p><section className="signup" aria-labelledby="waitlist"><h2 id="waitlist">Join Our Waitlist</h2><div className="form"><label className="email"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></svg><span className="sr-only">Email address</span><input disabled type="email" placeholder="Enter your email address"/></label><button disabled type="button">Join Waitlist</button></div><p className="preview-note">Design preview · Signup is not open yet.</p></section></div><img className="cart" src="/art/cart.webp" alt="Shopping cart filled with fresh groceries"/></section>
 <section className="cards" aria-label="Grocery planning basics">{basics.map(item=><TipCard key={item.image} item={item}/>)}</section>
 <section className="tips" aria-labelledby="tips-heading"><h2 id="tips-heading"><mark>Simple Shopping Tips</mark></h2><div className="cards">{tips.map(item=><TipCard key={item.image} item={item}/>)}</div></section></main></div>;
}
