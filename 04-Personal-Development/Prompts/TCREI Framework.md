### **What is the TCREI Framework?**

The TCREI framework is a structured approach to crafting effective AI prompts. It ensures that the AI understands your request by breaking it down into five essential components:

- **Task:** Define what you want AI to do, including specifying a persona and desired output format.
- **Context:** Provide relevant details that help AI generate more accurate and meaningful responses.
- **References:** Give examples or benchmarks to guide AI’s response style and structure.
- **Evaluate:** Review AI’s output to determine if it meets your needs.
- **Iterate:** Refine and tweak your prompt to improve results.

However, I believe this framework can be simplified further because the last two items, _Evaluate_ and _Iterate_, are more intuitive and tend to happen naturally. Including them may overcrowd the framework, so they can potentially be dropped.

Now, let’s take a deeper dive into the renewed framework of **TCR – Task, Context, and References.**

---

### **The TCR Framework**

|The Prompt Item (TCR)|Explanation|Considerations|Example|
|---|---|---|---|
|**Task**|Define what you want AI to do. Specify a **persona** and a **format**.|Who is the AI emulating? What output format do you need?|_“**As a nutritionist** specializing in plant-based diets, generate a weekly meal plan i**n a table format**, including breakfast, lunch, and dinner.”_|
|**Context**|Provide necessary **details** to refine the output.|What specific details would improve AI’s understanding?|_“Provide five easy-to-make vegetarian meal ideas **for a college student** with a **limited budget and access** to basic kitchen appliances.”_|
|**References**|Include **examples** to guide AI’s response.|How many references are ideal? Do they shape the tone, style, or content?  <br>Shots mean “references” or “examples.”  <br>– **few-shot prompting** (multiple examples)  <br>– **single-shot prompting** (one example)  <br>– **zero-shot prompting** (no examples)|“Generate five meal plans **based on these two references**:…”|

- Now, you will naturally **evaluate** whether the AI’s response meets your needs.
- If not, you will need to **iterate** or tweak your prompts to enhance results. You may need to simplify or add more detail.