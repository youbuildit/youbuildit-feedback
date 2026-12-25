// The message-square-text, bug and lightbulb icons are copied from Lucide, under the ISC license in LUCIDE-LICENSE.txt.
const ICON={
 "message-square-text": "<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\" /> <path d=\"M7 11h10\" /> <path d=\"M7 15h6\" /> <path d=\"M7 7h8\" />",
 "bug": "<path d=\"M12 20v-9\" /> <path d=\"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z\" /> <path d=\"M14.12 3.88 16 2\" /> <path d=\"M21 21a4 4 0 0 0-3.81-4\" /> <path d=\"M21 5a4 4 0 0 1-3.55 3.97\" /> <path d=\"M22 13h-4\" /> <path d=\"M3 21a4 4 0 0 1 3.81-4\" /> <path d=\"M3 5a4 4 0 0 0 3.55 3.97\" /> <path d=\"M6 13H2\" /> <path d=\"m8 2 1.88 1.88\" /> <path d=\"M9 7.13V6a3 3 0 1 1 6 0v1.13\" />",
 "lightbulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /> <path d=\"M9 18h6\" /> <path d=\"M10 22h4\" />"
};
const PTR='<svg class="ptr" style="left:X;top:Y" viewBox="0 0 24 24"><path d="M5 3l14 8.5-6.2 1.3L9.6 19z" fill="#292b25" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const ptr=(x,y)=>PTR.replace('X',x+'px').replace('Y',y+'px');
// The photograph is of a challenge page 1024 CSS px wide, cropped to its feedback link.
const shot=(o='')=>`<img src="feedback-link.png" style="width:${1024*.72}px;transform:translate(0px,${-150*.72}px)">`+o;
const link=(on)=>`<div class="hl" style="left:256px;top:161px;width:98px;height:27px;opacity:${on}"></div>`;
// A scene is either a form that types itself or a list of [html, ticks] frames.
const BANNER={head:'Say what to<br><em>build next.</em>',scenes:[
 {name:'Share feedback',icon:'message-square-text',bar:'youbuildit.vercel.app/challenge/build-your-own-git',cap:'Every challenge page links here',frames:[[shot(ptr(450,270)),6],[shot(ptr(395,225)),2],[shot(link(.6)+ptr(352,186)),2],[shot(link(1)+ptr(336,178)),16]]},
 {name:'Report a bug',icon:'bug',bar:'New issue · Bug Report',cap:'Say what broke and how to see it',title:'Bug: Step 3 is cut off on my phone',form:[['Challenge:','Build Your Own Shell'],['Describe the bug','The end of step 3 runs off the screen'],['Expected behavior','The whole step fits on the screen'],['Steps to reproduce','Open the challenge on a phone and scroll to step 3']]},
 {name:'Pitch an idea',icon:'lightbulb',bar:'New issue · Feature Request',cap:'Ask for the next challenge',title:'Feature: Build your own text editor',form:[['Type:','New Challenge'],['Challenge Idea','Open a file, change it and save it from a terminal'],['Difficulty Level:','Intermediate'],['Why would this be valuable?','I use one every day and never knew how it worked']]}]};
