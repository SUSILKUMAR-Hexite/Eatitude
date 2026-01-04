// import { fetchQueryData } from "@/utils/fetchQueryData";

import { Card, MixedWords, Section } from "@/components";
import { WhileInViewCard } from "@/components/WhileInViewCard";
import { JSX } from "react";
import "./page.css";

const defaultSVG = `<svg width="100%" height="100%" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M33.4068 12.2149V20.1319H46.337V11.9873C46.9919 11.7831 47.5919 11.4328 48.0917 10.9628C48.5914 10.4929 48.9778 9.91545 49.2217 9.27425C49.6486 8.14376 49.6092 6.89004 49.1123 5.78856C48.6153 4.68707 47.7014 3.82792 46.5714 3.39985C45.9281 3.16112 45.2389 3.07165 44.556 3.13822C44.2934 2.49697 43.9016 1.9166 43.4051 1.43321C42.9086 0.949832 42.318 0.573775 41.6699 0.328434C40.5308 -0.100145 39.2757 -0.104854 38.1334 0.315166C36.9912 0.735186 36.0381 1.55193 35.448 2.61633C33.3454 2.50732 31.3178 3.72962 30.537 5.8063C30.0701 7.03684 30.11 8.40227 30.6479 9.60348C31.1858 10.8047 32.1778 11.7437 33.4068 12.2149ZM47.6833 71.8446H14.252V80H65.7466V71.8446H47.6833ZM37.6896 28.9782L40.5566 32.1137L43.5258 29.2289C41.5898 28.9951 39.6386 28.9113 37.6896 28.9782Z" fill="#181A1B"/>
<path d="M33.9955 53.9407L30.6611 59.7184H22.7414V61.0415H21.3065C21.073 61.0415 20.8491 61.1342 20.684 61.2993C20.519 61.4644 20.4262 61.6883 20.4262 61.9218C20.4262 62.1552 20.519 62.3791 20.684 62.5442C20.8491 62.7093 21.073 62.802 21.3065 62.802H22.7414V70.2966H43.2411V62.802H44.6733C44.789 62.8022 44.9037 62.7796 45.0108 62.7355C45.1178 62.6913 45.2151 62.6265 45.2971 62.5448C45.3791 62.463 45.4442 62.366 45.4886 62.2591C45.5331 62.1522 45.5561 62.0375 45.5563 61.9218C45.5552 61.6882 45.4617 61.4645 45.2963 61.2996C45.1308 61.1346 44.9069 61.0419 44.6733 61.0415H43.2411V59.7184H31.7853L34.9371 54.2528L35.3841 54.3999C40.6071 56.1101 42.8269 47.9001 37.6433 46.2008C34.1931 45.0739 28.9264 43.4742 26.7094 40.4177C26.7462 40.3864 26.7844 40.3537 26.832 40.3224C27.3144 40.0002 27.8247 39.722 28.3569 39.4911V40.1984C28.8828 40.6153 29.3693 40.9655 29.7849 41.1945C32.0074 42.9264 35.5694 44.086 38.0903 44.9063L38.6231 45.0794C41.9207 46.16 42.9877 49.181 42.5884 51.6937C42.1251 54.5921 39.9299 56.6156 37.2482 56.6156C36.6101 56.6121 35.9767 56.5068 35.3718 56.3036C35.2723 56.2722 35.1579 56.2327 35.0597 56.2L33.6671 58.4783H44.3449V59.8015H44.7141C45.7852 59.8015 46.6586 60.6749 46.6586 61.746C46.6586 62.817 45.7852 63.6891 44.7141 63.6891H44.3449V70.6046H50.3119V40.0103C50.3841 40.0689 50.4604 40.1207 50.5327 40.1834C53.6095 42.8596 53.3138 47.5172 52.8478 51.1691C52.1556 56.5924 60.6613 56.5298 61.3453 51.1691C62.1316 45.0181 61.1069 38.6763 56.542 34.1754C53.6872 31.3656 49.8622 30.0507 45.9228 29.5996L41.8635 33.5459L45.3587 37.3681L43.9279 38.6763L35.2342 29.1663C34.1509 29.293 33.0485 29.4756 31.9488 29.7495C25.8223 30.9718 16.5181 33.9874 18.1533 41.8513C19.5432 48.5269 27.9767 51.9104 33.9955 53.9407ZM46.2212 21.0544H33.5036C33.5457 22.713 34.2341 24.2895 35.422 25.4477C36.6099 26.6058 38.2033 27.2541 39.8624 27.2541C41.5215 27.2541 43.1149 26.6058 44.3029 25.4477C45.4908 24.2895 46.1792 22.713 46.2212 21.0544Z" fill="#181A1B"/>
<path d="M28.6143 53.8453L28.5966 58.4783H30.0887L32.0673 55.1807C30.9018 54.7742 29.7501 54.3288 28.6143 53.8453ZM21.0816 51.988C20.9862 52.4281 21.0543 52.8996 21.1974 53.3221C21.3568 53.7417 21.6076 54.1015 21.8801 54.419C22.1758 54.731 22.4606 54.9586 22.6732 55.1957C22.9116 55.4314 23.097 55.6931 23.225 55.9479C23.3395 56.2041 23.3804 56.4643 23.2537 56.7532C23.1392 57.0475 22.8817 57.3214 22.5819 57.5681C22.9996 57.5335 23.391 57.3497 23.6843 57.0503C24.0058 56.73 24.1367 56.17 24.0208 55.7135C23.8287 54.8005 23.101 54.1805 22.6704 53.7118C22.218 53.228 21.9237 52.6843 21.9046 52.0752C21.8896 51.4634 22.1635 50.7807 22.5819 50.1321C21.876 50.4469 21.2601 51.1009 21.0816 51.988ZM25.0319 54.5035C24.9665 54.7992 25.0142 55.1167 25.1096 55.4015C25.2186 55.6849 25.3876 55.9302 25.5715 56.1427C25.7718 56.3567 25.964 56.512 26.1084 56.6701C26.2706 56.8295 26.3946 57.008 26.4818 57.1811C26.5249 57.2642 26.549 57.3559 26.5523 57.4494C26.5556 57.543 26.538 57.6361 26.5009 57.7221C26.4246 57.921 26.2501 58.1077 26.0471 58.2739C26.3294 58.2489 26.5936 58.1243 26.7925 57.9224C26.9008 57.8012 26.9781 57.6556 27.0177 57.498C27.0573 57.3404 27.0581 57.1755 27.02 57.0176C26.8906 56.4003 26.3973 55.9792 26.1071 55.6631C25.7991 55.3361 25.6002 54.9681 25.5892 54.5566C25.5783 54.1396 25.7623 53.6763 26.0485 53.2376C25.7908 53.3528 25.5642 53.5277 25.3874 53.7478C25.2107 53.968 25.0888 54.227 25.0319 54.5035Z" fill="currentColor"/>
</svg>`;

const pubIcon = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="100%" height="100%" viewBox="0 0 32 32"><path fill="currentColor" d="M26.5 14c-.5 0-1 .1-1.5.4V14c.2-.2.4-.3.6-.5 1-1 1.4-2.3 1.4-3.7-.1-1.7-1.1-3.2-2.7-4.1-1.1-.7-2.1-.8-3.3-.6-.2-.2-.4-.4-.7-.6-.2-.1-.3-.3-.5-.4l-.2-.1c-.2-.1-.3-.2-.5-.3-.1 0-.2-.1-.2-.1-.2-.1-.3-.1-.5-.2l-.2-.1c-.2-.1-.3-.1-.5-.2-.1 0-.1 0-.2-.1-.2 0-.3-.1-.6-.1h-.2c-.5-.1-1.1 0-1.6 0h-.3c-.2 0-.4.1-.7.1h-.2c-.4.4-.9.7-1.4 1 0 0-.1 0-.1.1-.6.4-1.2.9-1.7 1.4-1-.4-2-.6-3.1-.4-2.3.3-4.2 2.2-4.5 4.6-.3 2 .4 3.9 1.9 5.1v4c0 1.7-.6 3.3-1.7 4.4-1.1 1.1-1.5 2.6-1.1 4.2.5 1.6 2.1 2.8 4 2.8 1.1 0 2-.4 2.7-1.1.9.7 2 1.1 3.1 1.1h8c2.5 0 4.6-1.9 4.9-4.4.5.2 1 .4 1.6.4 1.9 0 3.5-1.6 3.5-3.5v-5c0-2.1-1.6-3.7-3.5-3.7zM14 25c0 .6-.4 1-1 1s-1-.4-1-1v-6c0-.6.4-1 1-1s1 .4 1 1v6zm6 0c0 .6-.4 1-1 1s-1-.4-1-1v-6c0-.6.4-1 1-1s1 .4 1 1v6zm4.2-12.9c-.6.6-1.4.9-2.2.9-.3 0-.6-.1-1-.2s-.8 0-1.1.3c-.2.3-.5.5-.8.8-.1.1-.2.2-.4.3l-.1.1c-.1.1-.2.1-.3.2l-.2.1c-.1 0-.2.1-.3.1l-.2.1c-.1 0-.2.1-.4.1h-.1c-.1 0-.2 0-.4.1H15.1c-.4-.1-.9-.2-1.3-.4l-.1-.1-.6-.3c-1-.7-2.3-.8-3.5-.4-1 .4-1.7 1.3-1.7 2.3v10.1c0 1-.8 1.8-1.9 1.8-.9 0-1.8-.6-2-1.3-.2-.8 0-1.6.5-2.1C6.1 23.1 7 21 7 18.7v-4.5c0-.3-.2-.6-.4-.8-1.2-.8-1.8-2.1-1.6-3.4.3-1.5 1.5-2.7 2.9-3h.6c.8 0 1.5.3 1.9.6.2.1.5.2.8.1.3-.1.5-.2.6-.4.4-.6 1-1.2 1.6-1.6h.1c.4-.2.7-.4 1.1-.5h.2c.1 0 .3-.1.5-.1h.1c.4 0 .7-.1 1.2 0h.1c.1 0 .2 0 .4.1h.2c.1 0 .2.1.3.1l.2.1c.1 0 .2.1.3.1l.1.1c.1.1.2.1.3.2l.1.1c.2 0 .4.1.5.2.3.2.5.5.8.8.3.3.7.5 1.1.3.8-.3 1.6-.2 2.3.2 1 .5 1.6 1.5 1.7 2.5 0 .8-.3 1.6-.8 2.2zM28 22.5c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5v-5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v5z"/></svg>`;

const casualDiningIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" xml:space="preserve" viewBox="0 0 128 128" fill="currentColor"><circle cx="25.3" cy="45.2" r="8.2"/><path d="M36.9 86.7H23.2V76.5l-7.1-12.1c-.3-.5-.1-1.1.3-1.4.5-.3 1.1-.1 1.4.3l8.2 14c.6 1 1.7 1.8 3 1.8h14c2 0 3.6-1.7 3.6-3.6 0-2-1.7-3.6-3.6-3.6l-11.8.1L22 56.4c-.7-1.2-2.1-1.9-3.7-1.9-.2 0-.8.1-1 .1s-.6.1-.8.2C9.7 57.1 4.3 67.9 4.3 79.1c-.1 3.4 0 6.2.2 8.9-.3 3.2 1.7 6.4 4.8 7.6.8.3 1.7.5 2.5.5h20.5v19.2c0 2.6 2.1 4.6 4.6 4.6 2.6 0 4.6-2.1 4.6-4.6V91.4c0-1.2-.5-2.4-1.4-3.3-.9-.9-2.1-1.4-3.2-1.4zM78.5 78.2h.2v-2.6H75.8c-1.7-5.5-5.9-9.6-11.1-10.2.2-.3.4-.6.4-1 0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5 1.5c0 .4.1.7.4 1-5.2.6-9.4 4.7-11.1 10.2H48.5v2.6h30z"/><path d="M28.7 80.9h69.4v3.7H28.7z"/><circle cx="101.5" cy="46" r="8.2"/><path d="M122.6 79.1c0-11.2-5.4-22.1-12.2-24.3-.2-.1-.6-.1-.8-.2-.2-.1-.8-.1-1-.1-1.7 0-3 .7-3.7 1.9l-9.3 15.8-11.8-.2c-1.9 0-3.6 1.6-3.6 3.6 0 1.9 1.6 3.6 3.6 3.6h14c1.3 0 2.4-.8 3-1.8l8.2-14c.3-.4.9-.6 1.4-.3.4.3.6.9.3 1.4l-7.1 12.1v10.2H90c-1.1 0-2.3.5-3.3 1.5-.9.8-1.4 2.1-1.4 3.3v23.9c0 2.6 2 4.6 4.6 4.6 2.6 0 4.6-2 4.6-4.6V96.1H115c.8 0 1.7-.2 2.5-.5 3.2-1.2 5.1-4.4 4.8-7.6.3-2.7.4-5.5.3-8.9z"/></svg>`;

const fineDiningIcon = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 214.539 214.539" width="100%" height="100%" fill="currentColor"><path d="M121.164 154.578h-6.625V89.14h38.937a7.27 7.27 0 0 0 0-14.538h-92.41a7.27 7.27 0 0 0 0 14.538h38.936v65.438h-6.625a7.27 7.27 0 0 0 0 14.539h27.787a7.27 7.27 0 1 0 0-14.539z"/><path d="M73.783 120.777a7.27 7.27 0 0 0-7.269-7.269H34.219c-11.08 0-13.41-16.14-13.509-16.869l-6.239-45.122c-.55-3.977-4.217-6.748-8.196-6.205A7.27 7.27 0 0 0 .07 53.508l6.229 45.053c.831 6.47 4.167 16.593 11.367 23.133l-7.485 38.956a7.267 7.267 0 0 0 5.766 8.509 7.264 7.264 0 0 0 8.509-5.766l6.792-35.349h17.579l6.792 35.349a7.27 7.27 0 0 0 14.275-2.744l-6.265-32.605h2.883a7.268 7.268 0 0 0 7.271-7.267zM208.267 45.313c-3.975-.543-7.646 2.229-8.196 6.205l-6.244 45.165c-.094.687-2.424 16.827-13.504 16.827h-32.295a7.27 7.27 0 1 0 0 14.538h2.883l-6.265 32.605a7.267 7.267 0 0 0 5.766 8.509 7.264 7.264 0 0 0 8.509-5.766l6.792-35.349h17.579l6.792 35.349a7.27 7.27 0 0 0 14.276-2.744l-7.485-38.953c7.198-6.534 10.532-16.64 11.357-23.065l6.238-45.123a7.27 7.27 0 0 0-6.203-8.198z"/></svg>`;

const quickServiceIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" fill="currentColor"><path d="M368 128h.09M479.55 96h-91.06l8.92-35.66 38.32-13.05c8.15-2.77 13-11.43 10.65-19.71a16 16 0 0 0-20.54-10.73l-47 16a16 16 0 0 0-10.36 11.27L355.51 96H224.45c-8.61 0-16 6.62-16.43 15.23A16 16 0 0 0 224 128h2.75l1 8.66A8.3 8.3 0 0 0 236 144c39 0 73.66 10.9 100.12 31.52A121.9 121.9 0 0 1 371 218.07a123.4 123.4 0 0 1 10.12 29.51 7.83 7.83 0 0 0 3.29 4.88 72 72 0 0 1 26.38 86.43 7.92 7.92 0 0 0-.15 5.53A96 96 0 0 1 416 376c0 22.34-7.6 43.63-21.4 59.95a80.12 80.12 0 0 1-28.78 21.67 8 8 0 0 0-4.21 4.37 108.19 108.19 0 0 1-17.37 29.86 2.5 2.5 0 0 0 1.9 4.11h49.21a48.22 48.22 0 0 0 47.85-44.14L477.4 128h2.6a16 16 0 0 0 16-16.77c-.42-8.61-7.84-15.23-16.45-15.23Z"/><path d="M108.69 320a23.87 23.87 0 0 1 17 7l15.51 15.51a4 4 0 0 0 5.66 0L162.34 327a23.87 23.87 0 0 1 17-7h196.58a8 8 0 0 0 8.08-7.92V312a40.07 40.07 0 0 0-32-39.2c-.82-29.69-13-54.54-35.51-72C295.67 184.56 267.85 176 236 176h-72c-68.22 0-114.43 38.77-116 96.8A40.07 40.07 0 0 0 16 312a8 8 0 0 0 8 8ZM185.94 352a8 8 0 0 0-5.66 2.34l-22.14 22.15a20 20 0 0 1-28.28 0l-22.14-22.15a8 8 0 0 0-5.66-2.34h-69.4a15.93 15.93 0 0 0-15.76 13.17A65.22 65.22 0 0 0 16 376c0 30.59 21.13 55.51 47.26 56 2.43 15.12 8.31 28.78 17.16 39.47C93.51 487.28 112.54 496 134 496h132c21.46 0 40.49-8.72 53.58-24.55 8.85-10.69 14.73-24.35 17.16-39.47 26.13-.47 47.26-25.39 47.26-56a65.22 65.22 0 0 0-.9-10.83A15.93 15.93 0 0 0 367.34 352Z"/></svg>`;

const restaurantIcon = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="100%" height="100%" fill="currentColor" viewBox="0 0 511.999 511.999"><path d="M505.13 46.625c-.021-17.365-5.931-32-17.536-43.52-3.84-3.819-9.92-4.139-14.165-.768-2.027 1.621-37.547 36.864-453.376 453.269-12.502 12.523-12.523 32.875-.043 45.333 6.059 6.059 14.101 9.387 22.656 9.387 8.512 0 16.533-3.328 22.571-9.344l135.787-135.808c52.309-52.309 74.965-59.563 87.445-60.459 23.445-1.685 43.669-10.411 58.517-25.259 67.947-67.967 158.293-166.037 158.144-232.831zM85.823 191.286c.064.064.085.149.149.213 14.507 14.272 34.475 22.699 57.707 24.405 12.352.896 27.968 8.939 47.765 24.597a10.66 10.66 0 0 0 6.613 2.304c2.731 0 5.483-1.045 7.552-3.136l34.069-34.091a10.693 10.693 0 0 0 .832-14.165c-22.315-28.267-24.789-42.645-24.683-51.008.213-18.987-7.744-37.931-22.443-52.565l-2.752-2.325s-.021 0-.021-.021l-96-81.344C90.11.331 83.368.907 79.571 5.387c-3.819 4.48-3.243 11.221 1.237 15.04l87.168 73.856-29.312 29.312-88.446-88.448c-4.16-4.16-10.923-4.16-15.083 0s-4.16 10.923 0 15.083l88.448 88.448-29.952 29.952-75.2-79.936c-4.032-4.288-10.795-4.48-15.083-.448s-4.48 10.795-.448 15.083l82.709 87.808c.065.064.15.085.214.149zM502.634 457.377 356.01 310.753a10.623 10.623 0 0 0-13.141-1.536c-11.797 7.253-25.344 12.245-40.32 14.805-3.925.661-7.147 3.477-8.363 7.275a10.654 10.654 0 0 0 2.624 10.773l160.555 160.555c6.037 6.037 14.08 9.365 22.635 9.365 8.555 0 16.576-3.328 22.635-9.365 6.059-6.037 9.365-14.08 9.365-22.613s-3.329-16.577-9.366-22.635z"/></svg>`;

const cafeIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" xml:space="preserve" width="100%" height="100%" viewBox="0 0 512.014 512.014"><path d="M490.674 277.347h-64c0-11.797-9.536-21.333-21.333-21.333h-384c-11.776 0-21.333 9.536-21.333 21.333v21.333c0 69.824 33.877 131.712 85.888 170.667H42.674c-11.776 0-21.333 9.536-21.333 21.333 0 11.776 9.557 21.333 21.333 21.333h320c11.797 0 21.333-9.557 21.333-21.333 0-11.797-9.536-21.333-21.333-21.333h-21.867a214.741 214.741 0 0 0 42.859-42.752c.128 0 .235.085.341.085 70.592 0 128-57.429 128-128 0-11.797-9.536-21.333-21.333-21.333zm-80.043 102.272c7.701-18.709 12.885-38.699 14.976-59.605h41.045c-7.274 28.139-28.629 50.581-56.021 59.605zM106.682 213.339a21.277 21.277 0 0 0 15.083-6.251c8.341-8.341 8.341-21.824 0-30.165-7.189-7.189-15.701-18.048-15.467-29.013.171-8.064 5.163-16.661 14.805-25.536.363-.32.725-.661 1.067-1.024 17.835-16.768 27.072-35.264 27.499-54.997.427-20.587-9.237-41.365-27.968-60.096-8.341-8.341-21.824-8.341-30.165 0-8.341 8.341-8.341 21.824 0 30.165 7.189 7.189 15.701 18.048 15.467 29.013-.171 8.064-5.163 16.661-14.805 25.536-.363.32-.725.661-1.067 1.024-17.813 16.768-27.072 35.264-27.499 54.997-.427 20.587 9.237 41.365 27.968 60.096a21.273 21.273 0 0 0 15.082 6.251zM213.737 213.347c5.461 0 10.944-2.091 15.083-6.251 8.341-8.341 8.341-21.845 0-30.165-7.168-7.189-15.701-18.069-15.467-29.013.171-8.064 5.163-16.661 14.827-25.536a28.72 28.72 0 0 0 1.131-1.131c17.771-16.747 26.987-35.221 27.413-54.912.427-20.587-9.237-41.365-27.968-60.075-8.341-8.341-21.845-8.341-30.165 0-8.341 8.32-8.341 21.824 0 30.165 7.189 7.189 15.701 18.048 15.467 28.992-.171 8.064-5.163 16.661-14.805 25.536a19.57 19.57 0 0 0-1.152 1.131c-17.771 16.747-26.987 35.221-27.392 54.912-.448 20.608 9.216 41.365 27.947 60.096a21.338 21.338 0 0 0 15.081 6.251zM319.685 213.347c5.461 0 10.944-2.091 15.083-6.251 8.341-8.341 8.341-21.845 0-30.165-7.168-7.189-15.701-18.069-15.467-29.013.171-8.064 5.163-16.661 14.827-25.536a28.72 28.72 0 0 0 1.131-1.131c17.771-16.747 26.987-35.221 27.413-54.912.427-20.587-9.237-41.365-27.968-60.075-8.341-8.341-21.845-8.341-30.165 0-8.341 8.32-8.341 21.824 0 30.165 7.189 7.189 15.701 18.048 15.467 28.992-.171 8.064-5.163 16.661-14.805 25.536a19.57 19.57 0 0 0-1.152 1.131c-17.771 16.747-26.987 35.221-27.392 54.912-.448 20.608 9.216 41.365 27.947 60.096a21.336 21.336 0 0 0 15.081 6.251z"/></svg>`;

const kioskIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 50 50" fill="currentColor"><path d="M13.469 0C8.773 0 4.938 3.813 4.938 8.5c0 4.688 3.835 8.5 8.53 8.5h25C43.165 17 47 13.187 47 8.5 47 3.812 43.164 0 38.469 0Zm31.343 16.875A10.47 10.47 0 0 1 38.47 19H32v22h-6.188c.329-.465.653-1.02.97-1.688C27.991 36.75 29 32.602 29 26c0-.55-.45-1-1-1H8.906A.996.996 0 0 0 8 26c0 .793.004 1.559.031 2.281A4.296 4.296 0 0 0 6.5 28C4.02 28 2 30.02 2 32.5S4.02 37 6.5 37h2.844c.273.89.562 1.648.875 2.313.316.667.64 1.222.969 1.687H7.5A2.502 2.502 0 0 0 5 43.5v4C5 48.879 6.121 50 7.5 50h38c1.93 0 3.5-1.57 3.5-3.5V42c0-.055.008-.102 0-.156ZM16 19v3h5v-3Zm-5.906 8h16.812c-.113 5.688-.968 9.387-1.937 11.438-.516 1.093-1.035 1.777-1.438 2.156-.304.285-.574.379-.593.406h-8.875c-.02-.027-.29-.121-.594-.406-.403-.38-.922-1.063-1.438-2.157-.969-2.05-1.824-5.75-1.937-11.437ZM6.5 30c.805 0 1.379.402 1.719.719.144 1.629.355 3.039.625 4.281H6.5A2.502 2.502 0 0 1 4 32.5C4 31.121 5.121 30 6.5 30ZM40 35a1.999 1.999 0 1 1 0 4 1.999 1.999 0 1 1 0-4Z"/></svg>`;

const bakeryIcon = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="100%" height="100%" fill="currentColor" version="1.1" viewBox="0 0 512 512"><path d="M34.258 277.584a624.1 624.1 0 0 1-2.46-2.058c-3.039-2.544-7.155-3.509-11.05-2.629-3.722.828-6.797 3.27-8.385 6.6l-.428 1.478c.018 0-10.042 34.01-11.288 53.258-1.281 20.494-.853 29.878 3.006 39.929 3.757 10.042 31.491 29.05 63.29 1.059 10.503-9.128 10.743-9.18 22.817-17.121 5.192-3.415 9.862-5.934 9.854-5.934 3.688-1.87 6.13-5.345 6.54-9.256.41-3.928-1.264-7.78-4.457-10.324a3700.52 3700.52 0 0 1-67.439-55.002zM175.648 295.721a5219.275 5219.275 0 0 1-51.439-122.826c-1.367-3.407-4.202-6.037-7.728-7.189a12.692 12.692 0 0 0-10.537 1.22c-.009-.008-5.49 2.562-14.03 8.506-20.186 14.098-38.084 30.996-52.736 50.397-5.431 7.208-8.966 13.646-8.966 13.646-3.39 5.15-2.382 11.946 2.408 15.976a3278.52 3278.52 0 0 0 12.86 10.768 3723.498 3723.498 0 0 0 71.583 58.142c3.791 2.997 7.592 5.994 11.399 8.982 3.365 2.639 7.89 3.519 12.057 2.34a4039.034 4039.034 0 0 0 33.046-9.52c3.501-1.025 6.37-3.399 7.925-6.558a11.85 11.85 0 0 0 .205-9.974 4091.935 4091.935 0 0 1-6.047-13.91zM511.352 334.232c-1.23-19.255-11.29-53.258-11.272-53.258l-.444-1.478c-1.588-3.33-4.662-5.763-8.386-6.6-3.894-.888-8.01.093-11.032 2.629a454.34 454.34 0 0 1-2.459 2.058 3773.896 3773.896 0 0 1-67.459 55c-3.193 2.528-4.867 6.396-4.457 10.324.427 3.919 2.851 7.386 6.54 9.256 4.765 2.177 4.696 2.245 9.102 5.388 11.75 8.394 13.066 8.53 23.568 17.667 31.8 27.982 59.534 8.984 63.292-1.059 3.86-10.049 4.287-19.442 3.007-39.927zM479.381 255.451c4.799-4.022 5.807-10.819 2.408-15.976 0 0-3.535-6.447-8.966-13.646-14.636-19.409-32.55-36.316-52.736-50.397-8.522-5.935-14.022-8.514-14.022-8.514a12.725 12.725 0 0 0-10.536-1.212 12.516 12.516 0 0 0-7.737 7.189 4271.031 4271.031 0 0 1-10.998 27.009 5171.004 5171.004 0 0 1-40.441 95.817l-6.046 13.91a11.84 11.84 0 0 0 .205 9.974c1.555 3.15 4.424 5.533 7.925 6.558a4327.842 4327.842 0 0 0 33.046 9.52c4.166 1.17 8.71.299 12.074-2.34 3.792-2.988 7.6-5.985 11.392-8.982a3753.937 3753.937 0 0 0 71.574-58.142c4.302-3.587 8.589-7.173 12.858-10.768zM374.796 161.171a12.943 12.943 0 0 0-.12-10.033 13.133 13.133 0 0 0-7.275-6.959s-8.471-4.074-19.35-7.592c-29.05-9.41-60.098-14.44-92.052-14.431-31.953 0-63 5.021-92.05 14.431-10.862 3.518-19.35 7.599-19.35 7.599a13.023 13.023 0 0 0-7.267 6.952 12.913 12.913 0 0 0-.128 10.033 3960.35 3960.35 0 0 0 8.232 20.127 5288.694 5288.694 0 0 0 45.232 106.661 5878.48 5878.48 0 0 0 12.45 28.248c2.272 5.149 7.744 8.334 13.586 7.924 0 0 22.919-2.869 39.296-2.886 16.378.016 39.297 2.903 39.297 2.903 5.849.393 11.314-2.809 13.586-7.941 4.184-9.402 8.334-18.82 12.458-28.248a5249.066 5249.066 0 0 0 45.24-106.661c2.749-6.712 5.499-13.415 8.215-20.127z"/></svg>`;

const foodTruckIcon = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 256 160" width="100%" height="100%" fill="currentColor"><path d="M64.54 111.462c-12.78 0-23.11 10.34-23.11 23.11 0 12.78 10.33 23.11 23.11 23.11 12.77 0 23.11-10.33 23.11-23.11 0-12.77-10.34-23.11-23.11-23.11zm0 31.96c-4.85 0-8.85-4-8.85-8.85s4-8.85 8.85-8.85 8.85 4 8.85 8.85-4 8.85-8.85 8.85zm145.5-32.95c-12.77 0-23.11 10.34-23.11 23.12 0 12.77 10.34 23.11 23.11 23.11 12.78 0 23.12-10.34 23.12-23.11 0-12.78-10.34-23.12-23.12-23.12zm0 31.97c-4.85 0-8.85-4-8.85-8.85 0-4.86 4-8.86 8.85-8.86 4.86 0 8.86 4 8.86 8.86 0 4.85-4 8.85-8.86 8.85zM2 2.002v119.44c0 4.48 3.52 8.56 8 8.56h22c.92 0 1.83-1.16 2-2 2.52-14.46 15.33-24.44 30.54-24.44 15.21 0 27.82 10.02 30.34 24.48.17.92 1.2 1.96 2.12 1.96h33v-128H2zm54.78 38.62c0 2.78-2.26 5.03-5.04 5.03v40.26c0 1.85-1.5 3.36-3.35 3.36s-3.36-1.51-3.36-3.36v-40.26c-2.78 0-5.03-2.25-5.03-5.03v-20.14h2.52v15.1h4.61v-15.1h2.52v15.1h4.61v-15.1h2.52v20.14zm30.59 45.29c0 .93-.38 1.77-.99 2.37-.6.61-1.44.99-2.37.99-1.85 0-3.35-1.51-3.35-3.36v-26.84H77.3v-33.55c0-2.78 2.25-5.04 5.03-5.04 2.78 0 5.04 2.26 5.04 5.04v60.39zM252 113.002h-5v-22c0-7.4-5.52-13-13-13h-24c-.5 0-1.1-.27-1.44-.61l-37.4-36.4c-1.68-1.68-3.72-2.91-6.16-2.99h-27v92h40c.92 0 1.83-1.16 2-2 2.52-14.46 14.83-25.43 30.04-25.43 15.22 0 27.82 11.01 30.34 25.47.17.92 1.7 1.96 2.62 1.96h2c4.79 0 9-4.31 9-9.02v-6.22c0-.93-.99-1.76-2-1.76zm-61-35h-41c-1.01 0-2-.99-2-2v-25.82c0-1.01.99-2.18 2-2.18h13c.5 0 1.52.55 1.94.89L192 75.002c1.01 1.26.6 3-1 3z"/></svg>`;

const bistroIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" xml:space="preserve" viewBox="0 0 45.001 45.001" fill="currentColor"><path d="M42.73 21.939c-.525-8.071-6.996-14.56-15.197-15.313.066-.182.109-.375.109-.58a1.707 1.707 0 0 0-3.412 0c0 .205.043.398.106.58-8.197.753-14.668 7.242-15.195 15.313h-2.27c0 1.139.924 2.063 2.064 2.063h1.851c-2.144 1.083-5.095 3.995-5.095 3.995l6.771 6.841 2.418-1.446h13.78l9.389-9.39h4.889c1.14 0 2.063-.924 2.063-2.063H42.73zm-14.886 6.99h-6.438c-.914 0-3.063-1.996-3.063-1.996h5.714c2.605 0 3.916-2.05 4.359-2.931h6.01c-2.356 1.33-6.582 4.927-6.582 4.927zM4.08 27.562l9.021 9.021-4.08 4.078L0 31.64l4.08-4.078z"/></svg>`;

const OurApproachBody = async () => {
  // const data = await fetchQueryData(OUR_SERVICES_QUERY);

  // if (!data) return null;

  // const { ourService: ourServices } = data?.acfOptionsOurServices?.ourServices;

  const ourApproaches = [
    {
      ourApproachTitle: "Menu Design",
      ourApproachDescription:
        "We design visually appealing and easy-to-navigate menus, enhancing the dining experience from the start.",
    },
    {
      ourApproachTitle: "Pricing Strategy",
      ourApproachDescription:
        "Our pricing strategy ensures quality and affordability, offering exceptional value without compromising taste.",
    },
    {
      ourApproachTitle: "Dish Description",
      ourApproachDescription:
        "We provide detailed descriptions and allergen info, helping customers choose dishes that suit their needs.",
    },
    {
      ourApproachTitle: "Menu Test",
      ourApproachDescription:
        "We test and refine our menu regularly based on customer feedback and trends to exceed expectations.",
    },
  ];

  if (!ourApproaches) return null;

  return (
    <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,0.6fr))] gap-4 justify-center">
      {ourApproaches.map((ourApproach: any, index: number) => {
        const { ourApproachTitle, ourApproachDescription } = ourApproach;

        const numBadge = `${index + 1}.`;

        const ourApproachTitleProps = {
          attributes: {
            content: `<em>${ourApproachTitle}</em>`,
          },
          className:
            "font-bold text-lg md:text-xl lg:text-2xl leading-8 md:leading-10",
          tag: "h3" as keyof JSX.IntrinsicElements,
        };

        return (
          <li key={`what-we-do-card-${index}`}>
            <Card className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-6 px-5 md:px-8 py-4 md:py-6 rounded-2xl">
              <div>
                <span
                  className="text-5xl md:text-7xl font-extrabold bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent leading-number relative"
                  data-num={numBadge}
                >
                  {numBadge}
                </span>
              </div>
              <div className="flex-1">
                <MixedWords {...ourApproachTitleProps} />
                <p className="mt-2 md:mt-3 leading-6 md:leading-7 text-xs md:text-sm font-light">
                  {ourApproachDescription}
                </p>
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
};

const ServiceCards = async () => {
  // const data = await fetchQueryData(CAREERS_QUERY);

  // if (!data) return null;

  // const { career: careers } = data?.acfOptionsCareers?.careers;

  // if (!careers) return null;

  const services = [
    {
      serviceTitle: "Pub",
      serviceDescription:
        "We streamline menu planning for enticing selections and vibrant events.",
      serviceIcon: pubIcon,
    },
    {
      serviceTitle: "Fine Dining Restaurant",
      serviceDescription:
        "We optimize FDR menu planning for culinary excellence and personalized service.",
      serviceIcon: fineDiningIcon,
    },
    {
      serviceTitle: "Casual Dining Restaurant",
      serviceDescription:
        "We prioritize CDR menu planning for family-friendly options and affordable pricing.",
      serviceIcon: casualDiningIcon,
    },
    {
      serviceTitle: "Quick Service Restaurant",
      serviceDescription:
        "We focus on efficient menu planning for reliable, fast service catering to busy individuals.",
      serviceIcon: quickServiceIcon,
    },
    {
      serviceTitle: "Restaurant",
      serviceDescription:
        "We customize menu planning to match each restaurant's concept and needs.",
      serviceIcon: restaurantIcon,
    },
    {
      serviceTitle: "Bistro",
      serviceDescription:
        "We ensure efficient menu planning for bistro curated selections and cozy ambiance.",
      serviceIcon: bistroIcon,
    },
    {
      serviceTitle: "Cafe",
      serviceDescription:
        "We handle menu planning to create inviting cafe atmospheres with fresh treats.",
      serviceIcon: cafeIcon,
    },
    {
      serviceTitle: "Bakery",
      serviceDescription:
        "We optimize menu planning for bakery aromas, baked goods, and charming displays.",
      serviceIcon: bakeryIcon,
    },
    {
      serviceTitle: "Kiosk",
      serviceDescription:
        "We implement menu planning to boost kiosk visibility and attract diverse clientele.",
      serviceIcon: kioskIcon,
    },
    {
      serviceTitle: "Food Truck",
      serviceDescription:
        "We manage menu planning for unique offerings and memorable food truck experiences.",
      serviceIcon: foodTruckIcon,
    },
  ];

  return (
    <ul className="my-4 w-full lg:my-6 grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(350px,0.6fr))] gap-4 justify-center">
      {services.map((service: any, index: number) => {
        const { serviceTitle, serviceDescription } = service;

        const serviceTitleProps = {
          attributes: {
            content: `<em>${serviceTitle}</em>`,
          },
          className:
            "font-bold text-sm md:text-base lg:text-lg leading-6 flex-1",
          tag: "h4" as keyof JSX.IntrinsicElements,
        };

        return (
          <li className="w-full" key={`career-card-${index}`}>
            <Card className="p-5 md:p-6 lg:p-8 rounded-2xl">
              <div className="flex gap-4 mb-1 md:mb-2 lg:mb-3 items-center">
                <div
                  className="w-6 h-6 md:w-8 md:h-8"
                  style={{ color: "#E96F24" }}
                  dangerouslySetInnerHTML={{
                    __html: service?.serviceIcon || defaultSVG,
                  }}
                />
                <MixedWords {...serviceTitleProps} />
              </div>
              <h3 className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                {serviceDescription}
              </h3>
            </Card>
          </li>
        );
      })}
    </ul>
  );
};

export default async function MenuInnovationStrategy() {
  // const data = await fetchQueryData(QUERY);

  // console.log(data);

  const titleProps = {
    attributes: {
      content: `<em>Master Your Menu</em> With Eatitude's<br/> Expert Planning Services`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h1" as keyof JSX.IntrinsicElements,
  };

  const anotherTitleProps = {
    attributes: {
      content: `<em>Our Menu</em> Planning Process`,
    },
    className:
      "font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center",
    tag: "h2" as keyof JSX.IntrinsicElements,
  };

  const anotherSubtitleProps = {
    attributes: {
      content: `<mark>&nbsp;Step-by-Step&nbsp;</mark>&nbsp; to Menu Excellence`,
    },
    className: "text-sm md:text-base lg:text-lg text-center font-extralight",
    tag: "p" as keyof JSX.IntrinsicElements,
  };

  return (
    <main className="flex flex-col justify-center items-center overflow-hidden min-w-[300px] flex-1 min-h-svh">
      <Section className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords {...titleProps} />
          <p className="text-center leading-6 max-w-4xl md:leading-7 text-xs md:text-sm lg:text-base">
            Unlock the full potential of your restaurant with Eatitude's bespoke
            menu planning services.
          </p>
        </div>
      </Section>
      <Section className="relative max-w-5xl my-6">
        <div className="bubble orange top-left opacity-50" />
        <div className="bubble gray bottom-right opacity-50" />
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
            Our Approach
          </h2>
        </div>
        <div className="max-w-4xl">
          <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base">
            We believe every great menu tells a story. Our approach combines
            strategic analysis, creative innovation, and operational
            practicality to ensure your menu not only looks good but performs
            well.
          </p>
        </div>
        <OurApproachBody />
      </Section>
      <Section className="relative max-w-5xl my-6">
        <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">
          Who Needs This Service
        </h2>
        <ServiceCards />
      </Section>
      <Section className="py-8">
        <div className="light-ray" />
        <div className="flex flex-col gap-3 md:gap-5">
          <MixedWords {...anotherTitleProps} />
          <MixedWords {...anotherSubtitleProps} />
        </div>
        <div className="timeline max-w-2xl mt-4">
          <ul className="flex flex-col gap-4 lg:gap-8 relative">
            <li className="grid gap-4 lg:gap-6 lg:min-h-[30vh]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">1</span>
              </div>
              <aside className="max-w-lg mt-4">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Menu Conceptualization
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Develop innovative menu concepts that align with the
                    restaurant's vision and engage the target audience.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[30vh]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block order-1 lg:order-3"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start order-2">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">2</span>
              </div>
              <aside className="max-w-lg mt-4 order-3 lg:order-1">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Recipe Development
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Craft and refine recipes, balancing flavors, textures, and scalability for consistent restaurant operations.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[30vh]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">3</span>
              </div>
              <aside className="max-w-lg mt-4">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Menu Engineering
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Optimize menu placement and pricing to boost profits, using data and psychology to highlight key items.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
            <li className="grid gap-4 lg:gap-6 lg:min-h-[30vh]  place-items-center lg:grid-cols-[1fr_auto_1fr] grid-cols-[auto_auto_1fr]">
              <div className="void-holder hidden lg:block order-1 lg:order-3"></div>
              <div className="w-10 h-10 flex items-center justify-center icon-holder bg-linear-to-b from-[#e5a178] to-[#a7653d] rounded-full self-start order-2">
                <span className="text-lg font-bold text-[rgb(12,12,12)]">4</span>
              </div>
              <aside className="max-w-lg mt-4 order-3 lg:order-1">
                <WhileInViewCard className="px-5 lg:px-6 py-4 lg:py-5 rounded-lg flex flex-col gap-2">
                  <p className="font-bold text-sm md:text-base lg:text-lg leading-6 flex-1">
                    Menu Rollout
                  </p>
                  <p className="leading-6 md:leading-7 text-xs md:text-sm font-light">
                    Introduce new menus, gather feedback, and refine offerings to enhance the dining experience continuously.
                  </p>
                </WhileInViewCard>
              </aside>
            </li>
          </ul>
        </div>
      </Section>
    </main>
  );
}
