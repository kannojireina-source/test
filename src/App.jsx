import { useState } from 'react'
import './App.css'

function App() {

  //配列や関数の定義は、"return"の外側に書く。

  //setTextは”追加したい”など操作を行うために作られたもの。
  const [text, setText] = useState("")        //定義するときにconstを使って、今回はlist(配列)を作りたいから const [] の形
  const [list, setList] = useState([]) //listのときは空文字””じゃなくて、[]にする。
  const [editindex, setEditindex] = useState(null)  //★nullについて調べる、三項演算子、onChang
                                                    //「null」は「値がないと示している」
                                                    //「undefined」は「まだ値が決まっていない」

  const [edittext, setEdittext] = useState("")


  const add = () => {
    setList([...list, text])  //[．．．〇〇,★★]  、．．．listで配列listの中身をバラバラにして並べて、その後ろに★★testを付け足すから結果的に追加する操作になる。
    setText("")                            //追加ボタンが押された処理の最後に、文字入力欄を空にする処理を入れる。 どうしてtext("")じゃなくてsetTextなの？
  }

  const del = (i) => {
    const dellist = list.filter((value, index) => (    //filterは条件に合ったものだけを残す。valueはみかん、もも、などのそれぞれのこと。indexは0,1,2,...といった番号のこと。

      index != i    //この場合、引数で取ってきたインデックス番号、iと異なるものだけを残す。⇒（削除ボタンが押されたものだけ消える）
    ))
    setList(dellist)

  }
  const edit = (i) => {
    setEditindex(i)
    setEdittext(list[i])

  }
  const save = (e) => {
    const editlist = list.map((todo, i) =>
      i === editindex ? e : todo
    )
    setList(editlist)
    setEditindex(null)


  }

  return (
    <>

      <h1>
        To do list
      </h1>
      <input          //見出しの大きさの文字 //入力してもらうところ
        value={text}    //どうして｛｝なの？
        onChange={(e) => setText(e.target.value)}          //eventのe。ピンク色の関数の後の()は引数。

        placeholder='ここに入力してください'               //はじめに入力欄にうっすら書かれているもの

      />
      <button
        onClick={add}  //追加ボタンが押されたら、追加の処理を行うだけで引数は必要ないから書かない。


      >
        追加
      </button>


      <ul>
        {list.map((value, index) => (
          <li key={index}>
            {editindex === index ? (
              <>
                <input
                  value={edittext}
                  onChange={(e) => setEdittext(e.target.value)}
                />
                <button onClick={() => save(edittext)}>保存</button>
                <button onClick={() => setEditindex(null)}>キャンセル</button>
              </>
            ) : (
              <>
                {value}
                <button onClick={() => edit(index)}>編集</button>

                <button >どくさいスイッチ<button/>
                <button>スイッチ５<button/>
                <button onClick={() => del(index)}>削除</button>
              </>
            )}







          </li>
        ))}
      </ul>




    </>


  )
}

export default App
