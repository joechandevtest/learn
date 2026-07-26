![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260402084743554.png)

https://www.youtube.com/watch?v=DNF0FJ9l7wo
![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720123012271.png)
![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720130636193.png)

項目目錄: /.claude/skills/skill-name1/
						|-skill.md
							|- Metadata + Instruction 
								|---
								|name: xxx - 動名詞, small letter with hyphen
								|description: when to be trigger 
														(1) 做什麼 + 何時用. Draft weekly status update for managers,
														(2) 用第3人稱. aggregating data from Google Drive and GitHub.
														(3) 使用者自然會說的話, 不是技術名詞, 是觸發詞, 不要太廣泛 . Use when user mentions ...
								|---
								| 你是XXX, 任務是, 要求如下:
							|- Resources
項目目錄: /.claude/skills/skill-name2/
						|-skill.md
![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720123931316.png)%20详细攻略/file-20260720123931316.png)
![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720184220481.png)%20详细攻略/file-20260720184220481.png)


在創建SKILL的檔案位置, 打開claude code
![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720124758346.png)%20详细攻略/file-20260720124758346.png)

以創作者靈感枯竭為例子.
![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720125008120.png)%20详细攻略/file-20260720125008120.png)


使SKILLS 在全項目(全局)都可被使用
![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720125154332.png)%20详细攻略/file-20260720125154332.png)

與MCP 的分別
![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720123012271.png)


坑
![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720183513376.png)%20详细攻略/file-20260720183513376.png)

Why
Agent Attitude
判斷時的Guiding principle

![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720184037438.png)%20详细攻略/file-20260720184037438.png)

Context Rot, token spent 
< 200 lines


請參考reference 資料夾裡面的output-formt.md
Reference
特訂情景

script不花token
只有script output 出來的會給到AI

 Seperation of Concerns
 ![](assets/Agent%20Skills%20(Claude%20Skills)%20详细攻略/file-20260720184743429.png)%20详细攻略/file-20260720184743429.png)

Maintain skill
New LLM model
let agent to review the failed skill

Delete duplicate
Reframe structure
Move to reference

