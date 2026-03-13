import './App.css'
import {useState} from 'react'

export default function App() {
  // Add your code here
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({text: "", priority: ""});
  const [activeItem, setActiveItem] = useState(null);
  return (
    <>
      <h1>Very Simple To Do App</h1>
      <h2>Track all the things you need to do</h2>
      <hr></hr>
      <div className="container" style={{display:'flex', gap:'3rem', alignItems:"flex-start"}}>
      <div id="inputs" className="card mb-3" style={{flex:1}}>
        <h3>Add an item</h3>
        <select className="form-select" id="inputGroupSelect01" onChange={(e)=>setNewItem({...newItem, priority: e.target.value})}>
          <option defaultValue>Choose a priority...</option>
          <option value="1">High</option>
          <option value="2">Medium</option>
          <option value="3">Low</option>
        </select>
        <textarea type="text" data-testid="create-todo-text" className="form-control" onChange={(e) => setNewItem({...newItem, text:e.target.value})}placeholder="Enter an item to add to your list" aria-label="Enter an item to add to your list" aria-describedby="button-addon2"value={newItem.text}></textarea>
        <button className="btn btn-outline-secondary" type="button" id="button-addon2"onClick={e=>{newItem.text && setItems([...items,{...newItem,id:crypto.randomUUID()}]);setNewItem({...newItem,text:''})}}>Add</button>
      </div>
      <div id="todo-items"className="card mb-3" style={{flex:2}}>
      <div className="list-group">
        <ul className="list-group" style={{gap:'1rem'}}>
          <h3>TODO LIST</h3>
          <div className="card mb-3">
          <div data-testid="todo-list">
            {items.length === 0 && <div className="card-body">Add your items here!</div>}
            {items.map((item) => (
              <ListItem key={item.id} item={item} activeItem={activeItem} setActiveItem={setActiveItem} setItems={setItems} />
            ))}
          </div>
          </div>
        </ul>
      </div>
      </div>
    </div>
    </>
  )
}

function ListItem({item, activeItem, setActiveItem, setItems}) {
  const [itemPriority, setItemPriority] = useState(item.priority);
  const [itemText, setItemText] = useState(item.text);
  return (
    <>
    <div className="card mb-3">
      {item.priority === "1" && <span className="badge bg-danger">High</span>}
      {item.priority === "2" && <span className="badge bg-warning">Medium</span>}
      {item.priority === "3" && <span className="badge bg-info">Low</span>}
      <div className="card-body">
        {item.id!==activeItem?.id && <li className="list-group-item">{itemText}</li>}
        {item.id===activeItem?.id && <textarea type="text" className="form-control" value={itemText} onChange={e=>setItemText(e.target.value)}></textarea>}
      </div>
      <div className="card-footer" style={{display:'flex', gap:'1rem'}}>
      {item.id===activeItem?.id && <select className="form-select" id="inputGroupSelect01" onChange={(e)=>setItemPriority(e.target.value)} value={itemPriority}>
          <option defaultValue>Choose a priority...</option>
          <option value="1">High</option>
          <option value="2">Medium</option>
          <option value="3">Low</option>
        </select>}
      {item.id!==activeItem?.id && <button className="btn btn-outline-secondary" type="button" onClick={e=>setActiveItem(item)}>Edit</button>}
      {item.id===activeItem?.id && <button className="btn btn-success" type="button" onClick={e=>{setItems(items=>items.map(i=>i.id===item.id?{...i,text:itemText,priority:itemPriority}:i));setActiveItem(null)}}>Save</button>}
      <button className="btn btn-danger" type="button" onClick={e=>{setItems(items=>items.filter(i=>i.id!==item.id));setActiveItem(null)}}>Delete</button>
      </div>
    </div>
    </>
  )
}