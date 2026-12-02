import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight,ArrowRight,ArrowUp,Search,User,ShoppingBag,Menu,X,Check,MessageCircle,Plus,Minus} from 'lucide-react';
import {Stage,Window,Text,Segmented,Button,type Act} from '../kit';
import '../kit/stageshow.css';
import './style.css';
import PadeliaHome from './PadeliaHome';
import KynHome from './KynHome';
import SportHome from './SportHome';
import StravoHome from './StravoHome';
import OliveHome from './OliveHome';
import WadizHome from './WadizHome';
const variant=(window as any).__VAMOS_VARIANT__||new URLSearchParams(location.search).get('variant')||'v01';
const Home=variant==='v02'?KynHome:variant==='v03'?SportHome:variant==='v04'?StravoHome:variant==='v05'?OliveHome:variant==='v06'?WadizHome:PadeliaHome;
import SitePage,{pageLabels} from './SitePage';

const samples=['샘플 01','샘플 02','샘플 03','샘플 04'];
const categories=['유니폼','티셔츠','바람막이','웜업'];
const inventory={ '인기 상품':['여자 배구바지','스포츠 양말','멀티 스포츠 티셔츠','공용 바지'], '티셔츠':['멀티 스포츠 티셔츠','DIY 티셔츠'], '바지':['여자 배구바지','공용 바지'], '양말':['스포츠 양말'], '배구용품':['배구용품']};
const initial={fabric:0,step:0};
async function demoScript(a:Act<typeof initial>){await a.wait(700);a.mark('choose');await a.click('fabric-premium');a.put({fabric:1});await a.wait(1100);a.mark('prepare');await a.click('prepare');a.put({step:1});await a.wait(1800);}
function RequestDemo(){return <Stage width={560} height={283} compact={{below:560,width:358,height:283}} initial={initial} poster={{fabric:1,step:1}} script={demoScript} play="once" palette="mono" fidelity="realistic" cursor={{at:{x:490,y:260}}} className="request-demo">{s=><Window url="VAMOS · 시안 요청 흐름" className="request-demo-window"><div className="demo-content"><Text className="demo-title">선택한 디자인으로 시안 준비</Text><div className="demo-line"><Text>디자인</Text><Text>샘플 01</Text></div><Text className="demo-label">원단 선택</Text><Segmented items={['클래식','프리미엄']} value={s.fabric} targets={['fabric-classic','fabric-premium']}/><div className="demo-button"><Button size="large" data-target="prepare" variant="primary">{s.step?'선택 내용 확인 준비':'선택 내용 확인'}</Button></div><Text className="demo-hint">시안 확정 후 명단·견적·결제가 이어집니다.</Text></div></Window>}</Stage>}
function Blank({label,className=''}:{label:string,className?:string}){return <div className={'image-slot '+className} role="img" aria-label={label+' 자리'}><span>{label}</span></div>}
function App(){
const readPage=()=>{const key=location.hash.replace('#/','');return Object.hasOwn(pageLabels,key)?key:'home'};
const [page,setPage]=useState(readPage);
useEffect(()=>{const update=()=>{setPage(readPage());setMobileMenu(false);window.scrollTo({top:0,behavior:'instant'})};addEventListener('hashchange',update);return()=>removeEventListener('hashchange',update)},[]);
useEffect(()=>{document.title=page==='home'?'VAMOS 흑백 홈 프로토타입':pageLabels[page]+' | VAMOS';},[page]);
const navigate=(key:string)=>{setMobileMenu(false);setModal(null);if(location.hash==='#/'+key){setPage(key);window.scrollTo({top:0,behavior:'instant'})}else location.hash='/'+key;};
const [mobileMenu,setMobileMenu]=useState(false),[tab,setTab]=useState('인기 상품'),[modal,setModal]=useState<any>(null),[annotate,setAnnotate]=useState(false),[sticky,setSticky]=useState(false),[view,setView]=useState('wide'),[fabric,setFabric]=useState('상담 후 결정'),[sleeve,setSleeve]=useState('반팔'),[composition,setComposition]=useState('상의'),[search,setSearch]=useState('');
const dialogRef=useRef<HTMLDialogElement>(null),lastFocus=useRef<HTMLElement|null>(null);
useEffect(()=>{const update=()=>setSticky(window.scrollY>620);window.addEventListener('scroll',update);return()=>window.removeEventListener('scroll',update)},[]);
useEffect(()=>{if(modal){lastFocus.current=document.activeElement as HTMLElement;dialogRef.current?.showModal();document.body.style.overflow='hidden'}else{dialogRef.current?.close();document.body.style.overflow='';lastFocus.current?.focus()}},[modal]);
const open=(type:string,title:string,extra:any={})=>{setMobileMenu(false);setModal({type,title,...extra})};
const request=(sample='',preferredFabric?:string)=>{if(preferredFabric)setFabric(preferredFabric);open('request','커스텀 시안 요청',{sample})};
const go=(id:string)=>{setMobileMenu(false);document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})};
const head=(id:string,n:string,title:string,desc:string,action?:React.ReactNode)=><div className="section-head"><div><div className="eyebrow">{n}</div><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>{action}</div>;
const btn=(label:string,fn:()=>void,solid=false)=><button className={'action '+(solid?'solid':'')} onClick={fn}>{label}<ArrowUpRight size={18}/></button>;
return <>
<div className="review-bar"><span>VAMOS <i/> HOME PROTOTYPE <b>{variant.toUpperCase()}</b></span><div><button className={view==='wide'?'selected':''} onClick={()=>setView('wide')}>PC</button><button className={view==='phone'?'selected':''} onClick={()=>setView('phone')}>모바일</button><button aria-pressed={annotate} onClick={()=>setAnnotate(!annotate)}>{annotate?'구역 번호 끄기':'구역 번호 보기'}</button></div></div>
<div className={'site wrap '+(view==='phone'?'phone-preview ':'')+(annotate?'annotated':'')}>
<a className="skip" href="#main">본문으로 이동</a>
{page==='home'?<Home open={open} request={request} navigate={navigate} mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} tab={tab} setTab={setTab} go={go}/>:<SitePage open={open} request={request} navigate={navigate} mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} tab={tab} setTab={setTab} page={page as keyof typeof pageLabels}/>} 
<div className={'floating-actions '+(sticky?'shown':'')}><button onClick={()=>open('contact','실제 담당자와 상담하기')}><MessageCircle size={18}/><span>담당자 상담</span></button><button className="mobile-primary" onClick={()=>request()}>시안 요청하기 <ArrowUpRight size={18}/></button><button className="top-button" aria-label="맨 위로" onClick={()=>go('top')}><ArrowUp size={18}/></button></div>
</div>
<dialog ref={dialogRef} className="preview-dialog" onCancel={()=>setModal(null)} onClick={e=>{if(e.target===e.currentTarget)setModal(null)}}><div className="dialog-top"><div><span className="eyebrow">PROTOTYPE PREVIEW</span><h2>{modal?.title}</h2></div><button className="close" autoFocus aria-label="미리보기 닫기" onClick={()=>setModal(null)}><X/></button></div><div className="dialog-content">
{modal?.type==='login'?<p className="preview-note">로그인 화면이 연결될 영역입니다.</p>:null}
{modal?.type==='request'?<><p className="preview-note">접수 화면으로 이어지는 흐름의 미리보기입니다. 실제 주문은 전송되지 않습니다.</p><div className="request-summary">선택 디자인 <b>{modal.sample||'레퍼런스 첨부 / 상담 후 결정'}</b></div><div className="option-group"><h3>원단</h3><div>{['클래식','프리미엄','상담 후 결정'].map(v=><button aria-pressed={fabric===v} onClick={()=>setFabric(v)} key={v}>{v}</button>)}</div></div><div className="option-group"><h3>소매</h3><div>{['반팔','민소매'].map(v=><button aria-pressed={sleeve===v} onClick={()=>setSleeve(v)} key={v}>{v}</button>)}</div></div><div className="option-group"><h3>구성</h3><div>{['상의','하의','상하의 세트'].map(v=><button aria-pressed={composition===v} onClick={()=>setComposition(v)} key={v}>{v}</button>)}</div></div><div className="summary-box"><b>선택 내용</b><p>{fabric} · {sleeve} · {composition}</p><small>색상·레퍼런스·요청사항은 접수 화면에서 추가합니다.</small></div><details className="demo-details"><summary>시안 요청 흐름 시연 보기</summary><RequestDemo/></details>{btn('선택 내용 확인',()=>open('summary','시안 요청 내용 확인',{sample:modal.sample}),true)}</>:null}
{modal?.type==='summary'?<><div className="summary-box"><p>디자인: {modal.sample||'레퍼런스 / 상담 후 결정'}</p><p>원단: {fabric}</p><p>소매: {sleeve}</p><p>구성: {composition}</p></div><p>실제 서비스에서는 접수 후 카카오톡에서 담당자와 시안을 협의합니다.</p><p className="preview-note">프로토타입에서 입력한 내용은 저장·전송되지 않습니다.</p></>:null}
{modal?.type==='sample'?<><Blank label={modal.sample+' 디자인 이미지'}/><p>샘플 선택 후 색상·원단·소매·구성을 정하고 요청사항을 작성합니다.</p>{btn('이 샘플로 시안 요청',()=>request(modal.sample),true)}</>:null}
{['samples','store','search'].includes(modal?.type)?<><p className="preview-note">홈 이외의 목록은 구조 검토용 미리보기입니다.</p>{modal.type==='search'&&<label className="search-field">상품명<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="티셔츠, 양말 등"/></label>}<div className="dialog-list">{(modal.type==='samples'?samples:Object.values(inventory).flat().filter((v,i,a)=>a.indexOf(v)===i).filter(v=>!search||v.includes(search))).map(p=><button key={p} onClick={()=>modal.type==='samples'?open('sample',p,{sample:p}):open('product',p)}>{p}<ArrowUpRight size={16}/></button>)}</div></>:null}
{modal?.type==='price'?<><h3>원단과 상품 구성에 따라 확인하세요.</h3><div className="simple-table"><div>원단 <b>클래식 / 프리미엄</b></div><div>구성 <b>상의 / 하의 / 세트</b></div><div>바람막이·웜업 <b>별도 견적</b></div></div><p className="preview-note">정확한 금액·부가세·최소 수량·할인·배송비는 CS 확인 후 반영합니다.</p>{btn('원하는 조건으로 시안 요청',()=>request(),true)}</>:null}
{['period','process'].includes(modal?.type)?<><h3>시안 확정 후 바로 제작되는 것은 아닙니다.</h3><ol className="dialog-steps">{['시안 요청과 담당자 상담','디자이너 시안 제작·수정·확정','이름·번호·사이즈 명단 제출','CS 작업지시서 작성·견적 안내','결제 후 생산 파일 작업·공장 제작','포장·배송 후 택배정보 안내'].map(t=><li key={t}>{t}</li>)}</ol><p className="preview-note">정확한 제작 시작 조건과 영업일 계산 기준은 확인 중입니다.</p></>:null}
{modal?.type==='design'?<><p>AI 시안, 참고 사진, 손그림, VAMOS 샘플을 바탕으로 요청할 수 있습니다.</p><p>엠블럼이 있다면 로고 AI 파일 유무를 확인해주세요. 정해진 디자인이 없어도 담당자와 협의할 수 있습니다.</p>{btn('레퍼런스로 시안 요청',()=>request(),true)}</>:null}
{['category','range'].includes(modal?.type)?<><p>{modal.product||'유니폼·티셔츠·바람막이·웜업·야구복·농구복·씨름복·후드·맨투맨·후드집업'} 제작 안내로 이어지는 화면입니다.</p><p>상품별 가격은 별도 확인하며, 시안 요청과 주문 진행 과정은 동일합니다.</p>{btn('시안 요청하기',()=>request(),true)}</>:null}
{modal?.type==='referee'?<><Blank label="심판 상품 이미지"/><p>심판 의류와 관련 상품을 모아 직접 구매하는 전용관입니다.</p><p>상품별 전용 주문 항목과 옵션은 해당 상세 화면에서 선택합니다.</p><p className="preview-note">홈 검토 단계이므로 실제 상품과 결제는 연결하지 않았습니다.</p></>:null}
{modal?.type==='product'?<><Blank label={modal.title+' 이미지'}/><p>옵션 선택과 사이트 내 구매로 이어지는 상품 상세 화면입니다.</p><p className="preview-note">상품명은 종류를 보여주는 임시 표시입니다. 실제 상품명·가격·이미지는 추후 반영합니다.</p></>:null}
{modal?.type==='brand'?<><h3>고퀄리티 커스텀 유니폼, 믿고 맡길 수 있는 VAMOS.</h3><p>높은 디자인 자유도와 좋은 원단, 담당자와의 원활한 소통을 중심으로 브랜드를 소개합니다.</p></>:null}
{modal?.type==='diy'?<><p>기존 티셔츠 디자인을 기반으로 10장 이상 커스텀 제작이 가능합니다.</p>{btn('티셔츠 시안 요청',()=>request(),true)}</>:null}
{modal?.type==='contact'?<><MessageCircle size={36}/><h3>카카오톡에서 실제 담당자가 응대합니다.</h3><p>커스텀 디자인과 제작 조건은 담당자와 대화하며 결정할 수 있습니다.</p><p className="preview-note">실제 채널 주소와 운영시간 확인 후 연결할 영역입니다.</p></>:null}
{['account','cart','policy'].includes(modal?.type)?<p>카페24의 {modal.title} 화면으로 연결할 영역입니다. 이번 프로토타입은 홈 구성만 검토합니다.</p>:null}
</div></dialog>
</>}
createRoot(document.getElementById('root')!).render(new URLSearchParams(location.search).has('demo')?<div className="demo-capture"><RequestDemo/></div>:<App/>);





