const contexts={home:'Course Home',assign:'Team Project Check-In 4',hw:'Homework 1',ed:'Ed Discussion',files:'Course Files',ann:'Announcements'};
const base=[
['guide','Team Project Guidelines','Canvas','Document','assign','Project milestones and design rationale.','Prepare a prototype, explain design decisions, and describe your evaluation plan.'],
['format','Document Formatting and Submission','Canvas','Course page','assign','Formatting and submission instructions.','Submit a single PDF using the fictional course template. Include an editable document link.'],
['proto','Final prototype clarification','Ed Discussion','Instructor post','assign','Clarification about the prototype deliverable.','Include three interactive screens.'],
['video','Video prototype clarification','Ed Discussion','Instructor post','assign','Clarification about the video deliverable.','Include a two-minute walkthrough.'],
['deadline','Check-In 4 deadline update','Ed Discussion','Announcement','assign','Updated deadline for Check-In 4.','The new deadline is December 9 at 9 AM.'],
['finaldate','Final project deadline update','Ed Discussion','Announcement','assign','Updated deadline for the final project.','The new deadline is December 16 at 9 AM.'],
['method','Final evaluation methods','Canvas','Document','assign','Evaluation method guidance.','Use a paired comparison.'],
['recruit','Participant recruitment guide','Canvas','Document','assign','Recruitment guidance.','Recruit volunteers through the course discussion board.'],
['peer','Peer review guide','Canvas','Course page','assign','How to request peer feedback.','Submit a separate copy to the peer review activity.'],
['hw1','Homework 1 clarification','Ed Discussion','Instructor post','hw','Clarification about examples.','Use two examples from everyday interfaces.'],
['lecture','Interaction design lecture','Canvas','Lecture','hw','Related lecture notes.','Feedback helps users understand the result of an action.'],
['test','Practice test discussion','Ed Discussion','Discussion','ed','Discussion about a fictional practice test.','Review the practice questions and feedback.'],
['rubric','Project rubric','Canvas','Document','assign','Assessment criteria.','Explain design rationale and limitations.'],
['ethics','Research participation','Ed Discussion','Discussion','assign','General discussion of participation.','Participation is voluntary.']];
const resources=base.map(([id,title,platform,type,context,summary,body],i)=>({id,title,platform,type,context,summary,body,author:platform==='Canvas'?'Course team':type==='Discussion'?'Alex Morgan':'Instructor Taylor',date:`Nov ${20+i%10}`,important:type==='Announcement'}));
const sets={X:[['Find the instructor clarification about the final prototype. What must it include?','three interactive screens','proto'],['Find the latest Check-In 4 deadline. What is the new date and time?','december 9 at 9 am','deadline'],['Find the final evaluation methods guide. What method is required?','paired comparison','method']],Y:[['Find the instructor clarification about the video prototype. What must it include?','two-minute walkthrough','video'],['Find the latest final project deadline. What is the new date and time?','december 16 at 9 am','finaldate'],['Find the participant recruitment guide. Where should volunteers be recruited?','course discussion board','recruit']]};
