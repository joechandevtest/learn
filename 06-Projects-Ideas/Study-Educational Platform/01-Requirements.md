## CMS
## User

# Target
# Function

### users
1. student@test.com | password123 | full Name: Test Student
2. admin@test.com | admin123 | full Name: Admin User | eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQHRlc3QuY29tIiwic3ViIjoiNjkxZjRjYWI3NWE3OWE5ZDMxZGRkMDIyIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzYzNjcwNTQ4LCJleHAiOjE3NjM3NTY5NDh9.jrW4EVkOVLRT-5QtRKMyexG3Vz_KNjd3t0c7zLoSMbI
## sub-function

## Current problems
1. How to get token of a user, too long to be displayed on terminal, just showing ...

### Use
Admin


When adding content, other than the existing topic and subject in the list, admin can add more
I don't get what the the difficulty scale from 1 to 5 means. If it is irrelevant, remove it.
Admin can review the content details from the Content Library
In the content library, adding filter and sort function.

In Generate questions, 
After selecting the content, admin can have the option to choose what kind of questions to be generated. Based on the selected content, generate a question about maths, for grade 9, question formats (multiple choices, short answer, fill in the blank, essay), difficulty (easy, medium, hard) to set the points. 
It is not necessary to generate 1 question based on 1 content. It is possible to generate multiple questions based on 1 content.

Give me category of the generated questions, to prepare to put questions into an assignment.
I want the student to write an assignment involved various topics and format
	suggest me how to do this step, is it by checking each questions one by one, or the AI can group me an assignment from the content.
Ability to see the model answer.

Able to review which question has been written by the student, the score they get. So i can decide to re use this question in the assignment.

Pagination 
 Manual Question Creation UI
    - Rich form for creating questions without AI
    - Support all question types with preview
    - Rubric builder for essay questions

View the result and performance of particular student


show me how to work out an assignment
Question id 

User experience improvement, no cross page selection.
generate questions from content, give filter and sort first instead of using drop down list that more content is tedious.
to each content, Indicate how many questions, when did it use to generate question, show in which assignment, so that admin can know they should use the same material again or too often.

How to create an assignment?
When i ticked the question, then click create assignment, it says assignment creation coming soon!
I want to put the ticked question into an assignment. Possible to add more question in the same assignment, so admin can find what assignment id or by name to add different questions after the first submission. Assignment can be edited, rearranged question order.

Assignment is created. The figures of the content is not updated. When I create a question and assign that question to an assignment. The content is still showing 0 questions and 0 assignments, so that all are never used - try it.

Also hope to have a choice to list the questions in grid or list. currently it is just in grid view.

Able to review and edit the question and model answer, explanation even after AI generated.
In each question, allow to click a button to pop up / split screen showing the content for admin reference during revision.


### Ver N
- For fill in the blank, a longer paragraph will be given to the student.
- Select to test what eg. tenses, vocabulary, ...sentence structure
- consume a website link, then automatically convert and store in the content.
- Attach resources (PDFs, links, videos) to assignments
- Set time limits and number of attempts for online tests
- Randomize questions and answer order to reduce cheating
- Gradebook view (all students, all assignments)
- Student progress dashboard (averages, missing work, trends)
- Item analysis for tests (question difficulty, commonly missed questions)



Student
- They cannot pick the question by themselves, assignments are assigned to them.
- They can review answered questions, also by topics, keywords search, or more variables in the next phases, their answer submitted, suggested answer when they are not answering any questions or assignment.
- should be able to click next, let AI evaluate in one shot instead of by each questions, to avoid loss of focus
- They should be able to see their statistics, see their improving progress.
- Make sure each student writing the assignment stats should be reflected to the admin, check the id or object issue if neceesary.
- Student should be able to assess to a personal dashboard, in it see get upcoming, overdue or past assignments, grade, to change their nick name, upload their profile picture, view their year of birth so that relevant grade can be calculated by the system.

- student dashboard, in the my assignments, overdue stat will be zero after student wrote it. currently, it is still showing overdue. For the past section in the my assignment. i need this as the page for student to review their previous submission. 
- in the submission details, model answer is not displayed now.
- Display in terms of assignment other than question, student can drill down to each question inside the assignment.
- For year of birth, student should not be able to change it but view it.

- create a registration page for student and teacher. the registration as a teacher needs to be approved by admin before effective.
- 




Dynamic picture background
based on the article, ai generate a picture
# Operate
start frontend 
start backend
	npm run start:dev



  Priority 3: Polish & Features

  7. Better Feedback Display
    - Visual score meter/progress bar
    - Color-coded feedback sections
    - Expandable/collapsible sections
    - Print/download feedback option
  8. Question Retry & Practice Mode
    - Allow students to retry questions
    - Practice mode with instant feedback
    - Track attempt history per question
  9. Dashboard Improvements
    - Charts for student progress over time
    - Recent activity feed
    - Quick stats cards with trends
    - Subject-wise performance breakdown
  10. Empty States
    - Friendly messages when no data exists
    - Call-to-action buttons in empty states
    - Onboarding guide for first-time users