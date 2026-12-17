/* Shared route-aware runtime for Gurdharam Enterprise (v=gurdharam75) */
(()=>{
  if(window.__gRuntimeLoaded)return;
  window.__gRuntimeLoaded=true;
  // Intercept Framer CMS ?range=a-b,c-d requests and slice locally (static CDNs like Vercel ignore ?range=)
  if(typeof window.fetch==="function"&&!window.__gFramerCmsFetchPatched){
    window.__gFramerCmsFetchPatched=true;
    const _gOrigFetch=window.fetch.bind(window);
    const _gCmsCache=new Map();
    window.fetch=function(input,init){
      try{
        const rawUrl=typeof input==="string"?input:(input&&typeof input.href==="string"?input.href:(input&&typeof input.url==="string"?input.url:""));
        if(rawUrl&&rawUrl.indexOf(".framercms")!==-1&&rawUrl.indexOf("range=")!==-1){
          const u=new URL(rawUrl,location.origin);
          if(u.origin===location.origin&&u.pathname.endsWith(".framercms")){
            const rangeParam=u.searchParams.get("range");
            if(rangeParam){
              const cacheKey=u.origin+u.pathname;
              let p=_gCmsCache.get(cacheKey);
              if(!p){
                p=_gOrigFetch(cacheKey,{credentials:"same-origin"}).then((res)=>{
                  if(!res.ok)throw new Error("CMS fetch "+res.status);
                  return res.arrayBuffer();
                }).then((ab)=>new Uint8Array(ab)).catch((err)=>{
                  _gCmsCache.delete(cacheKey);
                  throw err;
                });
                _gCmsCache.set(cacheKey,p);
              }
              return p.then((buf)=>{
                const segs=rangeParam.split(","),slices=[];
                let total=0;
                for(let i=0;i<segs.length;i++){
                  const parts=segs[i].trim().split("-");
                  const s=parseInt(parts[0],10);
                  const e=parts[1]===""?buf.length-1:parseInt(parts[1],10);
                  if(!Number.isInteger(s)||!Number.isInteger(e)||s<0||e<s||e>=buf.length){
                    throw new Error("Invalid CMS range "+segs[i]);
                  }
                  const sub=buf.subarray(s,e+1);
                  slices.push(sub);
                  total+=sub.length;
                }
                const out=new Uint8Array(total);
                let off=0;
                for(let i=0;i<slices.length;i++){out.set(slices[i],off);off+=slices[i].length;}
                return new Response(out,{status:200,statusText:"OK",headers:{"content-type":"application/octet-stream"}});
              });
            }
          }
        }
      }catch{}
      return _gOrigFetch(input,init);
    };
  }
  const HASH_SITE={"yptcMojYHSTi76yPZOtFxSJd8.png": ["Branders Automotive 3D", "https://branders-auto.vercel.app/", "link", ""], "9VHqXWPvO3o8JAUXpUWwid6I.png": ["Branders Automotive 3D", "https://branders-auto.vercel.app/", "link", ""], "c8xW3qBa1XjaUWorD1hb1wmp8FE.png": ["Dream Heights 3D", "https://dreamheights-source.vercel.app/", "link", ""], "HU4k4ktDq2EbGJhtb2DfQCepu0.png": ["Solum Minerals 3D", "https://solum-minerals.vercel.app/", "link", ""], "kruELrNfdzCbKhEkG4X85Xij7s.png": ["Giggling Care Club", "https://gigglingcareclub.vercel.app/", "link", ""], "IUwksVCrkbxWayX3Cth7OYvDYAk.png": ["Gurdharam AI \u00b7 Live Bot", "https://api.whatsapp.com/send/?phone=918699691011&text=Hello%20Gurdharam%20AI%2C%20testing%20live%20WhatsApp%20bot%20demo", "link", ""], "NiZRewqXcRmdd626SqDkMtvf4E.png": ["CP System Live Bot", "https://api.whatsapp.com/send/?phone=919779220581&text=Demo%20via%20gurdharam.com%3A%20Testing%20WhatsApp%20Business%20Bot", "link", ""], "DYTPfjK4e5TvO0R90cJM4vT1kKU.png": ["Gurdharam AI \u00b7 Verified", "https://api.whatsapp.com/send/?phone=918699691011&text=Hello%20Gurdharam%20AI%2C%20testing%20live%20WhatsApp%20bot%20demo", "link", ""], "1NZ0lV0eP8PViEztzOnPBuVIo.png": ["Enterprise WABA CRM", "https://129-154-242-55.sslip.io/", "link", ""], "8H7tJ5xQJRJoByGUPAIUb0fzOA.png": ["Clinic Booking Flow", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Clinic%20Appointment%20WhatsApp%20Bot", "link", ""], "Onf67uBszn2DbJx0Agkfu4SEOiA.png": ["Mind Here Business \u00b7 @MindHereBusiness", "/_g/reels/ch5_business.mp4", "video", "https://www.youtube.com/@MindHereBusiness"], "wi8BVXMTDaXZa5Th4ZRzqn6M.png": ["Fun Learning \u00b7 @EduFunLearning-m4r", "/_g/reels/ch1_funlearning.mp4", "video", "https://www.youtube.com/@EduFunLearning-m4r"], "5Pb2JIHMPnkY6uXMEA3ZYQOaSRA.png": ["Mystery DeMysters \u00b7 @MysteryDeMysters", "/_g/reels/short_history_2.mp4", "video", "https://www.youtube.com/@MysteryDeMysters"], "ebWRDcKmOGjRgvUzQJj2rAxXdUI.png": ["Nature Nourisher \u00b7 @NatureNourisher1", "/_g/reels/ch2_nature.mp4", "video", "https://www.youtube.com/@NatureNourisher1"], "PJ4pRrHLI318bDDiBF7Z1rYbU.png": ["Marvel Engeneering \u00b7 @MarvelEngeneering", "/_g/reels/ch4_marvel.mp4", "video", "https://www.youtube.com/@MarvelEngeneering"], "0GvsMeyXgiFE9PLQeiuGB6NIZsA.png": ["Kirat Interior \u00b7 Local Pack", "https://www.kiratinterior.com/", "link", ""], "p4e8BqI39e9kRPn7bCc2ZPOsbY.png": ["Kirat Interior \u00b7 Local Pack", "https://www.kiratinterior.com/", "link", ""], "NZscLtuh99pRSjq17KPsrPNh0M.png": ["JSON-LD & llms.txt Spec", "https://www.gurdharam.com/", "link", ""], "tb9BryGguXhKRDbUCVAfTJ07SAE.png": ["Solum Entity Schema", "https://solum-minerals.vercel.app/", "link", ""], "ecTNFO7up4oGtmfXWugsCvAJLWw.png": ["Core Web Vitals Audit", "https://gigglingcareclub.vercel.app/", "link", ""], "0dyhnsQN0YGvdi6LZDdDcaFCxWY.png": ["Two ERPs \u00b7 One Desk", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20College%20%26%20School%20ERP%20Desk%20walkthrough", "link", ""], "vJiUmn0a7QkB6kVdxeVYcHHdA.png": ["College ERP \u00b7 Fee Ledger", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20EduCore%20College%20ERP%20Fee%20Ledger%20walkthrough", "link", ""], "IpShjH9ap54N7BVv3newhBBeZiE.png": ["GST Sales Invoice Demo", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20Frappe%20GST%20Invoicing%20walkthrough", "link", ""], "5u3sp4uu3yBj2kYQ3NEpIom3ds.png": ["Stock Ledger Walkthrough", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20ERP%20Warehouse%20Inventory%20walkthrough", "link", ""], "Qixmpf9GRoC77oioqsiiv0Gv9M.png": ["WhatsApp Receipt Sync", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20ERP%20WhatsApp%20Receipts%20walkthrough", "link", ""], "PlNlL2cqkhVO6QV0XRkCGnJerWo.png": ["College & School ERP", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20College%20%26%20School%20ERP%20walkthrough", "link", ""], "Wa3oGlh10q3xdprP6xB8cfuMnz8.jpg": ["School ERP \u00b7 Enrollment", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20School%20ERP%20Admissions%20walkthrough", "link", ""], "EXp7foNPKIwgPwSLo1rSR8vKs.jpg": ["RBAC & Attendance Demo", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20School%20ERP%20RBAC%20%26%20Attendance%20walkthrough", "link", ""], "6JULR3V9Q059z74oZkS3pS4O8c.jpg": ["School ERP \u00b7 INR Receipt", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20School%20Fee%20Ledger%20walkthrough", "link", ""], "zAQUW3mmxaYrnbvelXMMbilXtMk.jpg": ["College ERP \u00b7 CBCS & Clearance", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20College%20Exam%20%26%20Gradebook%20ERP%20walkthrough", "link", ""], "95Y7xs2OC6N8PCdif3L5h0G1z8.png": ["KhetiConnect Live Billing", "https://kheticonnect.vercel.app/", "link", ""], "4G1s6C81uS9CNHulGY8giWu0F8.png": ["KhetiConnect Order Billing", "https://kheticonnect.vercel.app/", "link", ""], "MHOXs7eWmjD0rkcyGo3tEKOdrAY.jpg": ["GST 18% Thermal POS Demo", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20GST%2018%25%20Thermal%20POS%20walkthrough", "link", ""], "t7TfEIN6JJBsDlA6gzC4D6KlvE.jpg": ["WhatsApp Invoice PDF", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20WhatsApp%20Invoice%20PDF%20Flow%20walkthrough", "link", ""], "ygotWZ8yxA5qaQcbiA5peypBlE.png": ["Dealer Ledger Walkthrough", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20B2B%20Dealer%20Ledger%20Software%20walkthrough", "link", ""], "9ZMNCysWE7p0sn9DBByBDeJlQ.png": ["Doodh Hisab \u00b7 Case Study", "https://www.gurdharam.com/blog/doodhisaab-offline-dairy-ledger", "link", ""], "jwvQ3UtlNtu4ql9cBce3OAL2k8.png": ["KhetiConnect Agri Portal", "https://kheticonnect.vercel.app/", "link", ""], "HtGDXp3yzAKB8IoCf16EdribrUg.png": ["Doodh Hisab \u00b7 Case Study", "https://www.gurdharam.com/blog/doodhisaab-offline-dairy-ledger", "link", ""], "gxnu8oL4n3OcS9reMuqgjb7ob4.png": ["Fasal Doctor \u00b7 Case Study", "https://www.gurdharam.com/blog/fasal-doctor-offline-crop-disease-app", "link", ""], "Y75Q80d2M9sHfYfMqWbP8p4SGmo.png": ["Punjab App Suite \u00b7 Demo", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20Punjab%20AgTech%20%26%20Dairy%20App%20Suite%20walkthrough", "link", ""], "YTI4oEY061Skn84yW4v8KPJ5TZE.png": ["BioPrac Hardened Build", "https://bioprac.vercel.app/", "link", ""], "ObBe8oijUJJlDGc1UJmfys8EPy0.jpg": ["BioPrac Hardened Release", "https://bioprac.vercel.app/", "link", ""], "O1U58hWMqlJSyPbUrRQNWKocCws.jpg": ["Webhook HMAC-SHA256 Audit", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20API%20%26%20Webhook%20Security%20Audit%20walkthrough", "link", ""], "gsFh0rgNcmX4xWglN94WfqFyUXk.jpg": ["RBAC & Secret Scan Audit", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20RBAC%20%26%20Secret%20Scan%20Audit%20walkthrough", "link", ""], "XtXLQnurz7j58oKDwXr7THX2Y.jpg": ["Load & Core Vitals Audit", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20Production%20Performance%20Audit%20walkthrough", "link", ""]};
  const SLOT_FALLBACK={"orionix": {"#image-1": ["Branders Automotive 3D", "https://branders-auto.vercel.app/", "link", ""], "#image-2": ["Dream Heights 3D", "https://dreamheights-source.vercel.app/", "link", ""], "#image-3": ["Solum Minerals 3D", "https://solum-minerals.vercel.app/", "link", ""], "#image-4": ["Giggling Care Club", "https://gigglingcareclub.vercel.app/", "link", ""]}, "fizens": {"#image-1": ["CP System Live Bot", "https://api.whatsapp.com/send/?phone=919779220581&text=Demo%20via%20gurdharam.com%3A%20Testing%20WhatsApp%20Business%20Bot", "link", ""], "#image-2": ["Gurdharam AI \u00b7 Verified", "https://api.whatsapp.com/send/?phone=918699691011&text=Hello%20Gurdharam%20AI%2C%20testing%20live%20WhatsApp%20bot%20demo", "link", ""], "#image-3": ["Enterprise WABA CRM", "https://129-154-242-55.sslip.io/", "link", ""], "#image-4": ["Clinic Booking Flow", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Clinic%20Appointment%20WhatsApp%20Bot", "link", ""]}, "intelly": {"#image-1": ["Fun Learning \u00b7 @EduFunLearning-m4r", "/_g/reels/ch1_funlearning.mp4", "video", "https://www.youtube.com/@EduFunLearning-m4r"], "#image-2": ["Mystery DeMysters \u00b7 @MysteryDeMysters", "/_g/reels/short_history_2.mp4", "video", "https://www.youtube.com/@MysteryDeMysters"], "#image-3": ["Nature Nourisher \u00b7 @NatureNourisher1", "/_g/reels/ch2_nature.mp4", "video", "https://www.youtube.com/@NatureNourisher1"], "#image-4": ["Marvel Engeneering \u00b7 @MarvelEngeneering", "/_g/reels/ch4_marvel.mp4", "video", "https://www.youtube.com/@MarvelEngeneering"]}, "aurea": {"#image-1": ["Kirat Interior \u00b7 Local Pack", "https://www.kiratinterior.com/", "link", ""], "#image-2": ["JSON-LD & llms.txt Spec", "https://www.gurdharam.com/", "link", ""], "#image-3": ["Solum Entity Schema", "https://solum-minerals.vercel.app/", "link", ""], "#image-4": ["Core Web Vitals Audit", "https://gigglingcareclub.vercel.app/", "link", ""]}, "james-nolan": {"#image-1": ["College ERP \u00b7 Fee Ledger", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20EduCore%20College%20ERP%20Fee%20Ledger%20walkthrough", "link", ""], "#image-2": ["GST Sales Invoice Demo", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20Frappe%20GST%20Invoicing%20walkthrough", "link", ""], "#image-3": ["Stock Ledger Walkthrough", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20ERP%20Warehouse%20Inventory%20walkthrough", "link", ""], "#image-4": ["WhatsApp Receipt Sync", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20ERP%20WhatsApp%20Receipts%20walkthrough", "link", ""]}, "candreva": {"#image-1": ["School ERP \u00b7 Enrollment", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20School%20ERP%20Admissions%20walkthrough", "link", ""], "#image-2": ["RBAC & Attendance Demo", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20School%20ERP%20RBAC%20%26%20Attendance%20walkthrough", "link", ""], "#image-3": ["School ERP \u00b7 INR Receipt", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20School%20Fee%20Ledger%20walkthrough", "link", ""], "#image-4": ["College ERP \u00b7 CBCS & Clearance", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20College%20Exam%20%26%20Gradebook%20ERP%20walkthrough", "link", ""]}, "brandon-paul": {"#image-1": ["KhetiConnect Order Billing", "https://kheticonnect.vercel.app/", "link", ""], "#image-2": ["GST 18% Thermal POS Demo", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20GST%2018%25%20Thermal%20POS%20walkthrough", "link", ""], "#image-3": ["WhatsApp Invoice PDF", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20WhatsApp%20Invoice%20PDF%20Flow%20walkthrough", "link", ""], "#image-4": ["Dealer Ledger Walkthrough", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20B2B%20Dealer%20Ledger%20Software%20walkthrough", "link", ""]}, "kokoro": {"#image-1": ["KhetiConnect Agri Portal", "https://kheticonnect.vercel.app/", "link", ""], "#image-2": ["Doodh Hisab \u00b7 Case Study", "https://www.gurdharam.com/blog/doodhisaab-offline-dairy-ledger", "link", ""], "#image-3": ["Fasal Doctor \u00b7 Case Study", "https://www.gurdharam.com/blog/fasal-doctor-offline-crop-disease-app", "link", ""], "#image-4": ["Punjab App Suite \u00b7 Demo", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20Punjab%20AgTech%20%26%20Dairy%20App%20Suite%20walkthrough", "link", ""]}, "griddie": {"#image-1": ["BioPrac Hardened Release", "https://bioprac.vercel.app/", "link", ""], "#image-2": ["Webhook HMAC-SHA256 Audit", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20API%20%26%20Webhook%20Security%20Audit%20walkthrough", "link", ""], "#image-3": ["RBAC & Secret Scan Audit", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20RBAC%20%26%20Secret%20Scan%20Audit%20walkthrough", "link", ""], "#image-4": ["Load & Core Vitals Audit", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20Production%20Performance%20Audit%20walkthrough", "link", ""]}};
  const SLUG_META={"orionix": ["Branders Automotive 3D", "https://branders-auto.vercel.app/", "link", ""], "fizens": ["Gurdharam AI \u00b7 Live Bot", "https://api.whatsapp.com/send/?phone=918699691011&text=Hello%20Gurdharam%20AI%2C%20testing%20live%20WhatsApp%20bot%20demo", "link", ""], "intelly": ["Mind Here Business \u00b7 @MindHereBusiness", "/_g/reels/ch5_business.mp4", "video", "https://www.youtube.com/@MindHereBusiness"], "aurea": ["Kirat Interior \u00b7 Local Pack", "https://www.kiratinterior.com/", "link", ""], "james-nolan": ["Two ERPs \u00b7 One Desk", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20College%20%26%20School%20ERP%20Desk%20walkthrough", "link", ""], "candreva": ["College & School ERP", "https://api.whatsapp.com/send/?phone=918699691011&text=Demo%20via%20gurdharam.com%3A%20Requesting%20College%20%26%20School%20ERP%20walkthrough", "link", ""], "brandon-paul": ["KhetiConnect Live Billing", "https://kheticonnect.vercel.app/", "link", ""], "kokoro": ["Doodh Hisab \u00b7 Case Study", "https://www.gurdharam.com/blog/doodhisaab-offline-dairy-ledger", "link", ""], "griddie": ["BioPrac Hardened Build", "https://bioprac.vercel.app/", "link", ""]};
  const TEMPLATE_SLUG_MAP={
    "web development":"orionix",
    "whatsapp bots":"fizens",
    "ai content creation":"intelly",
    "seo & geo growth":"aurea",
    "frappe erp & billing":"james-nolan"
  };
  let routeCtrl=null;
  let lastRouteKey="";
  let rafId=0;

  function detectRoute(){
    const p=(location.pathname||"/").replace(/\/+$/,"")||"/";
    let r="other",slug="";
    if(p==="/")r="home";
    else if(p==="/products")r="products";
    else if(p.startsWith("/products/")){r="detail";slug=p.slice("/products/".length);}
    else if(p.startsWith("/docs/"))r="docs";
    const doc=document.documentElement;
    if(doc.getAttribute("data-g-route")!==r||doc.getAttribute("data-g-slug")!==slug){
      doc.setAttribute("data-g-route",r);
      doc.setAttribute("data-g-slug",slug);
      window.dispatchEvent(new CustomEvent("g:route",{detail:{route:r,slug}}));
    }
    return {route:r,slug,key:r+"|"+slug};
  }

  function openVideoModal(src,title,ytUrl){
    let dlg=document.getElementById("gd-video-dlg");
    if(!dlg){
      dlg=document.createElement("dialog");
      dlg.id="gd-video-dlg";
      dlg.setAttribute("tabindex","-1");
      dlg.innerHTML='<div class="gd-vd-hdr"><span id="gd-vd-title"></span><button type="button" class="gd-vd-close" aria-label="Close video">&times;</button></div><video controls playsinline autoplay muted loop></video><div id="gd-vd-ftr" class="gd-vd-ftr"><span id="gd-vd-meta">Live Gurdharam AI Fleet</span><a id="gd-vd-yt" class="gd-vd-yt" target="_blank" rel="noopener noreferrer">Open channel &#8599;</a></div>';
      document.body.appendChild(dlg);
      const vid=dlg.querySelector("video");
      const closeBtn=dlg.querySelector(".gd-vd-close");
      closeBtn.addEventListener("click",()=>{vid.pause();dlg.close();});
      dlg.addEventListener("click",(e)=>{if(e.target===dlg){vid.pause();dlg.close();}});
      dlg.addEventListener("close",()=>{vid.pause();});
      window.addEventListener("keydown",(e)=>{if(e.key==="Escape"&&dlg.open){e.preventDefault();vid.pause();dlg.close();}},true);
    }
    dlg.querySelector("#gd-vd-title").textContent=title||"AI Video Showcase";
    const ftr=dlg.querySelector("#gd-vd-ftr");
    const ytA=dlg.querySelector("#gd-vd-yt");
    if(ftr&&ytA){
      if(ytUrl){ftr.style.display="flex";ytA.href=ytUrl;ytA.style.display="inline-flex";}
      else{ftr.style.display="none";ytA.removeAttribute("href");}
    }
    const vid=dlg.querySelector("video");
    if(vid.getAttribute("src")!==src)vid.src=src;
    if(typeof dlg.showModal==="function")dlg.showModal();
    dlg.focus();
  }

  function extractFile(im){
    if(!im)return "";
    const candidates=[im.currentSrc||"",im.getAttribute("src")||""];
    const ss=im.getAttribute("srcset")||"";
    if(ss){
      const first=ss.split(",")[0].trim().split(/\s+/)[0]||"";
      if(first)candidates.push(first);
    }
    for(const u of candidates){
      if(!u||u.startsWith("data:"))continue;
      const fn=u.split("?")[0].split("#")[0].split("/").pop()||"";
      if(fn)return fn;
    }
    return "";
  }

  function initDetail(slug,signal){
    const slotMap=SLOT_FALLBACK[slug]||{};
    const fallback=SLUG_META[slug]||["Live Demo","/","link",""];

    function enhanceCards(){
      if(signal.aborted)return;
      ["#image-1","#image-2","#image-3","#image-4"].forEach((sel)=>{
        const wrap=document.querySelector(sel);
        if(!wrap)return;
        const box=wrap.querySelector("[data-framer-name='Image'],.framer-30uedt,.framer-lvmknp,.framer-15sbrpf,.framer-15rrfr7");
        if(!box)return;
        const im=box.querySelector("img");
        if(!im)return;
        const file=extractFile(im);
        if(!file){
          if(im.dataset.gLoadWait!=="1"){
            im.dataset.gLoadWait="1";
            im.addEventListener("load",()=>enhanceCards(),{once:true,signal});
          }
          return;
        }
        const basePng=file.replace(/\.webp$/i,".png"),baseJpg=file.replace(/\.webp$/i,".jpg"),baseJpeg=file.replace(/\.webp$/i,".jpeg");const info=HASH_SITE[file]||HASH_SITE[basePng]||HASH_SITE[baseJpg]||HASH_SITE[baseJpeg]||slotMap[sel]||fallback;
        const kind=info[2]||"link";
        const ytUrl=info[3]||"";
        const existing=box.querySelector(":scope > .gd-card-link");
        if(existing&&existing.dataset.gSlug===slug&&existing.dataset.gFile===file&&existing.dataset.gHref===info[1]&&existing.dataset.gYt===ytUrl){
          wrap.dataset.gdLiveHref=info[1];
          wrap.dataset.gdLiveLabel=info[0];
          wrap.dataset.gdLiveKind=kind;
          wrap.dataset.gdLiveYt=ytUrl;
          return;
        }
        if(existing)existing.remove();
        const a=document.createElement("a");
        a.className="gd-card-link";
        a.href=info[1];
        a.dataset.gSlug=slug;
        a.dataset.gFile=file;
        a.dataset.gHref=info[1];
        a.dataset.gKind=kind;
        a.dataset.gYt=ytUrl;
        if(kind==="video"){
          a.setAttribute("aria-label",`Watch ${info[0]}`);
          a.addEventListener("click",(e)=>{e.preventDefault();e.stopPropagation();openVideoModal(info[1],info[0],ytUrl);},{signal});
        }else{
          a.target="_blank";
          a.rel="noopener noreferrer";
          a.setAttribute("aria-label",`Open ${info[0]} live demo`);
        }
        const rim=document.createElement("i");
        rim.className="gd-card-rim";
        rim.setAttribute("aria-hidden","true");
        a.appendChild(rim);
        const chip=document.createElement("span");
        chip.className="gd-card-chip";
        const lbl=kind==="video"?`&#9654;&nbsp;${info[0]}`:`${info[0]} &#8599;`;
        chip.innerHTML=`<i class="gd-kg-fill" aria-hidden="true"></i><i class="gd-kg-fog" aria-hidden="true"></i><i class="gd-kg-inner" aria-hidden="true"></i><i class="gd-kg-hi" aria-hidden="true"></i><span class="gd-card-chip-txt">${lbl}</span>`;
        a.appendChild(chip);
        box.appendChild(a);
        wrap.dataset.gdLiveHref=info[1];
        wrap.dataset.gdLiveLabel=info[0];
        wrap.dataset.gdLiveKind=kind;
        wrap.dataset.gdLiveYt=ytUrl;
      });

      const thumbAnchors=Array.from(document.querySelectorAll(".framer-7PFuL .framer-zfDHL"));
      const targets=["#top","#image-1","#image-2","#image-3","#image-4"];
      thumbAnchors.forEach((a,idx)=>{
        if(idx>=targets.length||a.dataset.gThumbSlug===slug)return;
        a.dataset.gThumbSlug=slug;
        a.addEventListener("click",(e)=>{
          const el=document.querySelector(targets[idx]);
          if(el){e.preventDefault();el.scrollIntoView({behavior:"smooth",block:idx===0?"start":"center"});}
        },{signal});
      });
    }

    function syncActiveBottomDemoPill(){
      if(signal.aborted)return;
      const midY=window.innerHeight*0.5;
      let activeHref=fallback[1];
      let activeLabel=fallback[0];
      let activeKind=fallback[2]||"link";
      let activeYt=fallback[3]||"";
      let activeIdx=0;
      let bestDist=1e9;
      ["#image-1","#image-2","#image-3","#image-4"].forEach((sel,i)=>{
        const el=document.querySelector(sel);
        if(!el||!el.dataset.gdLiveHref)return;
        const r=el.getBoundingClientRect();
        if(r.top<window.innerHeight*0.8&&r.bottom>window.innerHeight*0.2){
          const d=Math.abs((r.top+r.bottom)*0.5-midY);
          if(d<bestDist){
            bestDist=d;activeHref=el.dataset.gdLiveHref;activeLabel=el.dataset.gdLiveLabel||fallback[0];
            activeKind=el.dataset.gdLiveKind||"link";activeYt=el.dataset.gdLiveYt||"";activeIdx=i+1;
          }
        }
      });
      const thumbAnchors=Array.from(document.querySelectorAll(".framer-7PFuL .framer-zfDHL"));
      thumbAnchors.forEach((t,idx)=>t.classList.toggle("is-active",idx===activeIdx));
      document.querySelectorAll(".framer-uhhgop-container a.framer-y203a").forEach((pill)=>{
        pill.setAttribute("href",activeHref);
        pill.setAttribute("aria-label","Open "+activeLabel);
        if(activeKind==="video"){pill.removeAttribute("target");}
        else{pill.setAttribute("target","_blank");pill.setAttribute("rel","noopener noreferrer");}
      });
      const topBar=document.querySelector(".framer-7PFuL .framer-omi516");
      if(topBar){
        const links=Array.from(topBar.querySelectorAll("a"));
        const liveA=links.find((l)=>/live/i.test(l.textContent||"")||/globe/i.test(l.getAttribute("aria-label")||""))||links[0];
        if(liveA){
          if(liveA.getAttribute("href")!==activeHref)liveA.setAttribute("href",activeHref);
          liveA.dataset.gdPillHref=activeHref;
          liveA.dataset.gdPillLabel=activeLabel;
          liveA.dataset.gdPillKind=activeKind;
          liveA.dataset.gdPillYt=activeYt;
          if(activeKind==="video"){
            liveA.removeAttribute("target");
          }else{
            liveA.setAttribute("target","_blank");
            liveA.setAttribute("rel","noopener noreferrer");
          }
          if(liveA.dataset.gPillBound!=="1"){
            liveA.dataset.gPillBound="1";
            liveA.addEventListener("click",(e)=>{
              if(liveA.dataset.gdPillKind==="video"){
                e.preventDefault();
                openVideoModal(liveA.dataset.gdPillHref,liveA.dataset.gdPillLabel,liveA.dataset.gdPillYt||"");
              }
            },{signal});
          }
        }
      }
    }

    const runSync=()=>{enhanceCards();syncActiveBottomDemoPill();};
    runSync();
    window.addEventListener("scroll",syncActiveBottomDemoPill,{passive:true,signal});
    const mo=new MutationObserver(()=>{
      if(rafId)return;
      rafId=requestAnimationFrame(()=>{rafId=0;onRouteChange();if(!signal.aborted)runSync();});
    });
    mo.observe(document.body||document.documentElement,{
      childList:true,subtree:true,attributes:true,attributeFilter:["src","srcset"]
    });
    signal.addEventListener("abort",()=>mo.disconnect());
  }

  let preloadObs=null,playObs=null,reelBtnObs=null,reelExitObs=null,observedReelBtn=null,observedReelSec=null,svcSlideObs=null;
  const visPaused=new Set();
  function isInactiveServiceTab(v){
    const slide=v&&v.closest?v.closest(".framer-144jyoi,.framer-prhudp,.framer-1kpw8sw"):null;
    if(!slide)return false;
    try{return parseFloat(getComputedStyle(slide).opacity)<0.05;}catch{return false;}
  }
  function syncServiceSlide(slide){
    if(!slide)return;
    const v=slide.querySelector("video");
    if(!v||!isNodeShown(v)||v._gInSvcView!==true)return;
    let op=1;
    try{op=parseFloat(getComputedStyle(slide).opacity);}catch{}
    if(op>=0.05){forcePlay(v,true);}
    else{
      v._gAllowPlay=false;
      v._gPlayTok=(v._gPlayTok||0)+1;
      try{v.pause();}catch{}
    }
  }
  function observeServiceSlide(v){
    const slide=v&&v.closest?v.closest(".framer-144jyoi,.framer-prhudp,.framer-1kpw8sw"):null;
    if(!slide||slide.dataset.gSvcObs==="1"||!("MutationObserver" in window))return;
    slide.dataset.gSvcObs="1";
    if(!svcSlideObs){
      svcSlideObs=new MutationObserver((muts)=>{
        for(const m of muts){syncServiceSlide(m.target);}
      });
    }
    svcSlideObs.observe(slide,{attributes:true,attributeFilter:["style","class"]});
  }
  function isNodeShown(el){
    if(!el||!el.isConnected)return false;
    let cur=el;
    while(cur&&cur.nodeType===1){
      try{if(getComputedStyle(cur).display==="none")return false;}catch{}
      cur=cur.parentElement;
    }
    return true;
  }
  function resetFirstPlay(v){
    if(!v||v.dataset.gFirstPlay==="1")return;
    v.dataset.gFirstPlay="1";
    const doReset=()=>{
      if(v.dataset.gDidReset==="1")return;
      v.dataset.gDidReset="1";
      try{if(v.currentTime>0.35)v.currentTime=0;}catch{}
    };
    if(v.readyState>=1)doReset();
    else v.addEventListener("loadedmetadata",doReset,{once:true});
  }
  function forcePlay(v,resetOnce){
    if(!v||!isNodeShown(v))return;
    v._gAllowPlay=true;
    const tok=(v._gPlayTok=(v._gPlayTok||0)+1);
    if(v.preload==="none")v.preload="auto";
    v.muted=true;
    v.playsInline=true;
    if(resetOnce)resetFirstPlay(v);
    if(!v.paused&&!v.ended)return;
    const p=v.play();
    v._gPlayP=p;
    if(p&&typeof p.then==="function"){
      p.then(()=>{
        if(v._gPlayTok===tok&&!v._gAllowPlay){try{v.pause();}catch{}}
      },()=>{});
    }
  }
  function safePause(v){
    if(!v)return;
    v._gAllowPlay=false;
    const tok=(v._gPlayTok=(v._gPlayTok||0)+1);
    const p=v._gPlayP;
    try{v.pause();}catch{}
    if(p&&typeof p.then==="function"){
      p.then(()=>{
        if(v._gPlayTok===tok&&!v._gAllowPlay){try{v.pause();}catch{}}
      },()=>{});
    }
  }
  function bindPlayGuard(v){
    if(!v||v.dataset.gPlayGuard==="1")return;
    v.dataset.gPlayGuard="1";
    v.addEventListener("play",()=>{
      if(!isNodeShown(v)||v._gAllowPlay===false){
        try{v.pause();}catch{}
        if(v.dataset.gFirstPlay!=="1"&&v.readyState>=1&&v.currentTime>0.35){
          try{v.currentTime=0;}catch{}
        }
      }
    });
  }
  function clearReelObs(){
    if(reelBtnObs){reelBtnObs.disconnect();reelBtnObs=null;}
    if(reelExitObs){reelExitObs.disconnect();reelExitObs=null;}
    observedReelBtn=null;
    observedReelSec=null;
  }
  function bindMobileReel(v){
    const prEl=document.getElementById("playreel");
    const playBtn=prEl?Array.from(prEl.querySelectorAll(".framer-5czkxl-container")).find(isNodeShown):null;
    const enterTarget=playBtn||prEl;
    if(!enterTarget)return;
    const mode=playBtn?"btn":"sec";
    if(v.dataset.gReelBound===mode&&observedReelBtn===enterTarget&&observedReelSec===prEl)return;
    clearReelObs();
    v.dataset.gReelBound=mode;
    observedReelBtn=enterTarget;
    observedReelSec=prEl;
    if(!("IntersectionObserver" in window))return;
    reelBtnObs=new IntersectionObserver((entries)=>{
      for(const ent of entries){
        if(!v.isConnected||!isNodeShown(v)){safePause(v);continue;}
        if(ent.isIntersecting){forcePlay(v,true);}
        else if(mode==="sec"){safePause(v);}
      }
    },{rootMargin:"0px 0px",threshold:0.6});
    reelBtnObs.observe(enterTarget);
    if(prEl&&prEl!==enterTarget){
      reelExitObs=new IntersectionObserver((entries)=>{
        for(const ent of entries){
          if(!ent.isIntersecting){safePause(v);}
        }
      },{rootMargin:"0px 0px",threshold:0.01});
      reelExitObs.observe(prEl);
    }
  }
  function syncVideoPlayback(){
    const vids=document.querySelectorAll("video");
    if(!vids.length)return;
    // Observer 1: live gurdharam.com v55 900px pre-buffer (zero black frames on scroll!)
    if(!preloadObs&&"IntersectionObserver" in window){
      preloadObs=new IntersectionObserver((entries)=>{
        for(const ent of entries){
          const v=ent.target;
          if(ent.isIntersecting&&!v.closest("#gd-video-dlg")&&isNodeShown(v)){
            if(v.preload==="none")v.preload="auto";
          }
        }
      },{rootMargin:"900px 0px",threshold:0.01});
    }
    // Observer 2: strict viewport playback for #service / #introductions / CTA videos
    // Match Kota/v55: do NOT force-play inactive opacity:0 #service tabs; svcSlideObs swaps playback on tab change
    if(!playObs&&"IntersectionObserver" in window){
      playObs=new IntersectionObserver((entries)=>{
        for(const ent of entries){
          const v=ent.target;
          if(v.closest("#gd-video-dlg"))continue;
          const isSvc=!!v.closest(".framer-144jyoi,.framer-prhudp,.framer-1kpw8sw");
          if(ent.isIntersecting&&isNodeShown(v)){
            if(isSvc){
              v._gInSvcView=true;
              if(!isInactiveServiceTab(v)){forcePlay(v,true);}
              else{v._gAllowPlay=false;v._gPlayTok=(v._gPlayTok||0)+1;try{v.pause();}catch{}}
            }else{forcePlay(v,true);}
          }else{
            if(isSvc)v._gInSvcView=false;
            safePause(v);
          }
        }
      },{rootMargin:"0px 0px",threshold:0.15});
    }
    vids.forEach((v)=>{
      if(v.closest("#gd-video-dlg"))return;
      if(v.closest("#hero-video,#hero-video-1"))return;
      const isReel=!!v.closest("#hero-video-2");
      if(!isNodeShown(v)){
        v.preload="none";
        v.autoplay=false;
        v.removeAttribute("autoplay");
        safePause(v);
        if(v.dataset.gVidObs==="1"){
          if(preloadObs)preloadObs.unobserve(v);
          if(playObs)playObs.unobserve(v);
          delete v.dataset.gVidObs;
        }
        if(isReel){delete v.dataset.gReelBound;clearReelObs();}
        return;
      }
      if(v.dataset.gVidObs!=="1"){
        v.dataset.gVidObs="1";
        v.disablePictureInPicture=true;
        v.autoplay=false;
        v.removeAttribute("autoplay");
        v.muted=true;
        v.playsInline=true;
        v._gAllowPlay=false;
        bindPlayGuard(v);
        safePause(v);
        if(preloadObs)preloadObs.observe(v);
        if(!isReel&&playObs)playObs.observe(v);
        if(!isReel)observeServiceSlide(v);
      }
      if(isReel)bindMobileReel(v);
      else if(v._gInSvcView===true&&isInactiveServiceTab(v)&&!v.paused){v._gAllowPlay=false;v._gPlayTok=(v._gPlayTok||0)+1;try{v.pause();}catch{}}
    });
  }


  function syncSeoA11y(){
    const isDetail=location.pathname.indexOf("/products/")===0;
    document.querySelectorAll("h1.framer-text").forEach((h1)=>{
      if(h1.dataset.gSpaced==="1")return;
      h1.querySelectorAll("br").forEach((br)=>{
        const prev=br.previousSibling;
        if(!prev||(prev.nodeType===3&&!/\s$/.test(prev.nodeValue||""))||prev.nodeType!==3){
          br.parentNode.insertBefore(document.createTextNode(" "),br);
        }
      });
      h1.dataset.gSpaced="1";
    });
    document.querySelectorAll("a").forEach((a)=>{
      const rawHref=a.getAttribute("href");
      const txt=(a.textContent||"").trim();
      if(a.classList.contains("framer-y203a")){
        if(a.closest(".framer-ewrdrr-container")){
          a.setAttribute("href","#top");
          a.setAttribute("aria-label","Back to top");
          return;
        }
        if(a.closest(".framer-wbded5-container")){
          if(!rawHref)a.setAttribute("href","#service");
          a.setAttribute("aria-label","Previous service");
          a.dataset.gHrefKeepClick="1";
          return;
        }
        if(a.closest(".framer-2o6hhq-container")){
          if(!rawHref)a.setAttribute("href","#service");
          a.setAttribute("aria-label","Next service");
          a.dataset.gHrefKeepClick="1";
          return;
        }
        if(!rawHref){
          a.setAttribute("href",isDetail?"#showcase":"/products");
          if(!a.getAttribute("aria-label")&&!txt)a.setAttribute("aria-label","View service details");
          a.dataset.gHrefKeepClick="1";
        }else if(!a.getAttribute("aria-label")&&!txt){
          a.setAttribute("aria-label","Open link");
        }
        return;
      }
      if(a.classList.contains("framer-zfDHL")&&!a.getAttribute("aria-label")&&!txt){
        const h=rawHref||"";
        const m=h.match(/#(top|image-(\d+))/i);
        a.setAttribute("aria-label",m?(m[1].toLowerCase()==="top"?"Product overview":"Showcase "+m[2]):"Product gallery item");
      }
      if(!rawHref||rawHref===""){
        if(/system info/i.test(txt))a.setAttribute("href","#system-info");
        else if(/let.?s start|start a project|ask a question|contact/i.test(txt))a.setAttribute("href","#contact");
        else a.setAttribute("href","/products");
        a.dataset.gHrefKeepClick="1";
      }
    });
    document.querySelectorAll("img").forEach((im)=>{
      if(!im.hasAttribute("alt"))im.setAttribute("alt","");
      if(!im.getAttribute("width")||!im.getAttribute("height")){
        const s=im.getAttribute("src")||"";
        if(s.indexOf("emblem_india_white.png")!==-1){
          im.setAttribute("width","96");
          im.setAttribute("height","152");
        }else{
          const qm=s.match(/[?&]width=(\d+)&height=(\d+)/i);
          if(qm){im.setAttribute("width",qm[1]);im.setAttribute("height",qm[2]);}
          else if(im.naturalWidth>0&&im.naturalHeight>0){
            im.setAttribute("width",String(im.naturalWidth));
            im.setAttribute("height",String(im.naturalHeight));
          }
        }
      }
    });
  }
  if(!window.__gSeoClickBound){
    window.__gSeoClickBound=true;
    window.addEventListener("click",(e)=>{
      const a=e.target&&e.target.closest?e.target.closest('a[data-g-href-keep-click="1"]'):null;
      if(a)e.preventDefault();
    });
  }

  function onRouteChange(){
    document.querySelectorAll('#hero-video video,#hero-video-1 video').forEach((v)=>{
      if(!isNodeShown(v)){
        v.preload="none";
        v.autoplay=false;
        v.removeAttribute("autoplay");
        safePause(v);
        delete v.dataset.gHeroVid;
        return;
      }
      if(v.dataset.gHeroVid==="1")return;
      v.dataset.gHeroVid="1";
      v.preload="auto";
      v.autoplay=true;
      v.loop=true;
      v.muted=true;
      v.playsInline=true;
      v.disablePictureInPicture=true;
      if(!v.poster)v.poster="/_g/hero_pill_poster.jpg?v=gurdharam75";
      forcePlay(v,false);
    });
    syncVideoPlayback();
    syncSeoA11y();
    const cur=detectRoute();
    if(cur.key===lastRouteKey)return;
    lastRouteKey=cur.key;
    if(routeCtrl)routeCtrl.abort();
    routeCtrl=new AbortController();
    if(cur.route!=="home")clearReelObs();
    if(cur.route==="detail")initDetail(cur.slug,routeCtrl.signal);
  }

  function patchHistory(){
    ["pushState","replaceState"].forEach((fn)=>{
      const orig=history[fn];
      if(typeof orig!=="function")return;
      history[fn]=function(...args){
        const res=orig.apply(this,args);
        setTimeout(onRouteChange,0);
        return res;
      };
    });
    window.addEventListener("popstate",onRouteChange);
    if(window.navigation&&typeof window.navigation.addEventListener==="function"){
      window.navigation.addEventListener("navigatesuccess",onRouteChange);
    }
  }

  // Capture-phase shim: let /blog links perform native cross-document View Transition navigation (never hijacked by Framer router)
  window.addEventListener("click",(e)=>{
    const a=e.target&&e.target.closest?e.target.closest('a[href="/blog"],a[href^="/blog/"]'):null;
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.stopImmediatePropagation();
  },true);

  // Subtle liquid-glass reverse-silo guide link on /products/:slug -> canonical /blog guide
  const SERVICE_GUIDE_MAP={
    "orionix":["website-development-cost-india","Web Cost Guide"],
    "fizens":["whatsapp-bot-cost-india","WhatsApp Bot Guide"],
    "intelly":["ai-content-creation-service-india","AI Video Guide"],
    "aurea":["seo-geo-growth-india","SEO & GEO Guide"],
    "james-nolan":["frappe-erpnext-implementation-cost","Frappe ERP Guide"],
    "candreva":["school-college-erp-per-student-pricing","ERP Pricing Guide"],
    "brandon-paul":["gst-billing-software-small-business","GST Billing Guide"],
    "kokoro":["custom-business-app-development-cost","Custom App Guide"],
    "griddie":["security-code-audit-checklist","Audit Checklist"],
  };
  window.addEventListener("g:route",(ev)=>{
    const ex=document.getElementById("gd-guide-pill");
    if(ex)ex.remove();
    const d=ev.detail||{};
    if(d.route!=="detail"||!SERVICE_GUIDE_MAP[d.slug])return;
    const [gSlug,gLbl]=SERVICE_GUIDE_MAP[d.slug];
    const pill=document.createElement("a");
    pill.id="gd-guide-pill";
    pill.href="/blog/"+gSlug;
    pill.textContent=gLbl+" ↗";
    pill.style.cssText="position:fixed;right:20px;bottom:84px;z-index:40;display:inline-flex;align-items:center;height:36px;padding:0 16px;border-radius:100px;background:rgba(153,153,153,.16);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#fff;font:400 13px/1 'Aspekta 400','Inter',sans-serif;text-decoration:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 -1px 0 rgba(255,255,255,.2),0 8px 20px rgba(0,0,0,.35);";
    document.body.appendChild(pill);
  });

  // Capture-phase safety net for unresolved Home #templates `:c0l_CrWLZ` circle links
  document.addEventListener("click",(e)=>{
    const a=e.target&&e.target.closest?e.target.closest('a[href*=":c0l_"]'):null;
    if(!a)return;
    e.preventDefault();
    e.stopPropagation();
    const wrap=a.closest("[data-framer-name^='Template']")||a.parentElement;
    const txt=(wrap&&wrap.innerText||"").toLowerCase();
    let targetSlug="orionix";
    for(const [k,s] of Object.entries(TEMPLATE_SLUG_MAP)){if(txt.includes(k)){targetSlug=s;break;}}
    location.assign("/products/"+targetSlug);
  },true);

  // Native Kota Hero -> Playreel scroll morph (fallback when Framer codeOverride Vc does not mount)
  let gMorphBound=false,gMorphRaf=0,gMorphSpacer=null,gMorphSrc=null,gMorphOrigStyle=null,gMorphActive=false,gMorphOvOrig=null,gMorphHv=null;
  function initHeroPlayreelMorph(){
    if(gMorphBound)return;
    gMorphBound=true;
    const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
    const lerp=(a,b,t)=>a+(b-a)*t;
    const rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)");
    const restore=()=>{
      const hv=document.getElementById("hero-video");
      const ov=document.getElementById("hero-video-overlay");
      if(gMorphSpacer&&gMorphSpacer.parentNode){gMorphSpacer.parentNode.removeChild(gMorphSpacer);}
      gMorphSpacer=null;
      if(hv&&gMorphActive){
        if(gMorphOrigStyle!==null)hv.setAttribute("style",gMorphOrigStyle);
        else hv.removeAttribute("style");
      }
      if(ov&&gMorphOvOrig!==null){
        if(gMorphOvOrig)ov.setAttribute("style",gMorphOvOrig);
        else ov.removeAttribute("style");
      }
      gMorphOrigStyle=null;
      gMorphOvOrig=null;
      gMorphHv=null;
      gMorphActive=false;
      if(hv&&document.documentElement.getAttribute("data-g-route")==="home"&&window.innerWidth>=810){
        const vid=hv.querySelector("video");
        if(vid&&isNodeShown(vid)&&(vid.dataset.gWantPlay==="1"||vid.paused)){
          delete vid.dataset.gWantPlay;
          forcePlay(vid,false);
        }
      }
    };
    const update=()=>{
      gMorphRaf=0;
      if(document.documentElement.getAttribute("data-g-route")!=="home"){restore();gMorphSrc=null;return;}
      if(window.innerWidth<810||(rm&&rm.matches)){restore();gMorphSrc=null;return;}
      const hv=document.getElementById("hero-video");
      const pv=document.getElementById("playreel-video");
      const ov=document.getElementById("hero-video-overlay");
      if(!hv||!pv){restore();return;}
      const pr=pv.getBoundingClientRect();
      const vh=window.innerHeight||1;
      const p=clamp((vh-pr.top)/vh,0,1);
      // Outside Playreel transition (above Hero or scrolled completely past Playreel)
      if(p<=0.001){restore();gMorphSrc=null;return;}
      // Capture original Hero pill rect once before detaching (re-anchor if React replaced hv)
      if(gMorphActive&&(gMorphHv!==hv||!gMorphSpacer||!gMorphSpacer.isConnected)){restore();}
      if(!gMorphActive){
        const r=hv.getBoundingClientRect();
        gMorphSrc={left:r.left,top:r.top,docTop:r.top+window.scrollY,width:r.width,height:r.height};
        gMorphOrigStyle=hv.getAttribute("style");
        gMorphOvOrig=ov?(ov.getAttribute("style")||""):null;
        gMorphHv=hv;
        const sp=document.createElement("div");
        sp.setAttribute("aria-hidden","true");
        sp.style.cssText=`width:${Math.max(0,r.width)}px;height:${Math.max(0,r.height)}px;flex:none;pointer-events:none;visibility:hidden;margin:0;`;
        hv.insertAdjacentElement("afterend",sp);
        gMorphSpacer=sp;
        gMorphActive=true;
      }
      // Also stop following once Playreel scrolls offscreen above viewport
      const past=pr.bottom<=0;
      const sr=gMorphSpacer?gMorphSpacer.getBoundingClientRect():null;
      const srcL=sr?sr.left:gMorphSrc.left;
      const srcT=sr?(sr.top+window.scrollY):gMorphSrc.docTop;
      const srcW=sr?sr.width:gMorphSrc.width;
      const srcH=sr?sr.height:gMorphSrc.height;
      const l=lerp(srcL,pr.left,p);
      const t=lerp(srcT,pr.top,p);
      const w=lerp(srcW,pr.width,p);
      const h=lerp(srcH,pr.height,p);
      const br=Math.max(0,12*(1-p));
      hv.style.position="fixed";
      hv.style.left=l+"px";
      hv.style.top=t+"px";
      hv.style.width=Math.max(0,w)+"px";
      hv.style.height=Math.max(0,h)+"px";
      hv.style.maxWidth="none";
      hv.style.maxHeight="none";
      hv.style.margin="0";
      hv.style.transform="none";
      hv.style.borderRadius=br+"px";
      hv.style.overflow="hidden";
      hv.style.pointerEvents="none";
      hv.style.zIndex="3";
      hv.style.opacity=past?"0":"1";
      hv.style.visibility=past?"hidden":"visible";
      const vid=hv.querySelector("video");
      if(vid){
        if(past){
          if(!vid.paused||vid._gAllowPlay!==false){
            vid.dataset.gWantPlay="1";
            safePause(vid);
          }
        }else if(vid.paused||vid.dataset.gWantPlay==="1"){
          delete vid.dataset.gWantPlay;
          forcePlay(vid,false);
        }
      }
      if(ov){
        ov.style.position="fixed";
        ov.style.left=l+"px";
        ov.style.top=t+"px";
        ov.style.width=Math.max(0,w)+"px";
        ov.style.height=Math.max(0,h)+"px";
        ov.style.maxWidth="none";
        ov.style.maxHeight="none";
        ov.style.margin="0";
        ov.style.transform="none";
        ov.style.pointerEvents="none";
        ov.style.zIndex="8";
        ov.style.borderRadius=br+"px";
        ov.style.overflow="hidden";
        ov.style.opacity=past?"0":String(p);
        ov.style.visibility=past?"hidden":"visible";
      }
    };
    const sched=()=>{if(!gMorphRaf)gMorphRaf=requestAnimationFrame(update);};
    window.addEventListener("scroll",sched,{passive:true});
    window.addEventListener("resize",()=>{restore();gMorphSrc=null;sched();onRouteChange();},{passive:true});
    window.addEventListener("g:pldone",()=>{restore();gMorphSrc=null;sched();});
    window.addEventListener("g:route",()=>{restore();gMorphSrc=null;sched();});
    setTimeout(sched,150);
  }
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){
      document.querySelectorAll("video").forEach((v)=>{
        if(v.closest("#gd-video-dlg")||v.paused)return;
        visPaused.add(v);
        try{v.pause();}catch{}
      });
    }else{
      Array.from(visPaused).forEach((v)=>{
        visPaused.delete(v);
        if(v.isConnected&&isNodeShown(v)&&v._gAllowPlay!==false){forcePlay(v,false);}
      });
    }
  });
  initHeroPlayreelMorph();
  patchHistory();
  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",onRouteChange,{once:true});
  }else{
    onRouteChange();
  }
  const rootTarget=document.getElementById("main")||document.body||document.documentElement;
  if(window.MutationObserver&&rootTarget){
    let gTimer=0;
    new MutationObserver(()=>{
      if(gTimer)return;
      gTimer=setTimeout(()=>{gTimer=0;onRouteChange();},280);
    }).observe(rootTarget,{childList:true,subtree:true});
  }
})();
