window.addEventListener('DOMContentLoaded', function() {
    const elHeader = document.getElementById('headerInclude');
    const elFooter = document.getElementById('footerInclude');

    elHeader.outerHTML = `
      <!-- 건너뛰기 링크 -->
    <div id="krds-skip-link">
      <a href="#breadcrumb">본문 바로가기</a>
    </div>
    <!-- //건너뛰기 링크 -->
    
    <!-- 상단 배너영역 -->
    <div id="krds-masthead">
      <div class="toggle-wrap">
        <div class="toggle-head">
          <div class="inner">
            <span class="nuri-txt">이 누리집은 대한민국 공식 전자정부 누리집입니다.</span>
            <!-- <button type="button" class="krds-btn xsmall text toggle-btn">
							공식 누리집 확인방법 <i class="svg-icon ico-angle"></i>
							<span class="sr-only">열기</span>
						</button> -->
          </div>
        </div>

        <!-- <div class="toggle-body">
					<div class="inner">
						<dl class="nuri">
							<dt>공식 누리집 주소 확인하기</dt>
							<dd class="desc">
								go.kr 주소를 사용하는 누리집은 대한민국 정부기관이 관리하는 누리집입니다.<br>
								이밖에 or.kr 또는 .kr등 다른 도메인 주소를 사용하고 있다면 아래 URL에서 도메인 주소를 확인해 보세요
							</dd>
							<dd>
								<a href="#" class="krds-btn xsmall text" target="_blank" title="새 창 열기">
									운영중인 공식 누리집보기 <i class="svg-icon ico-link"></i>
								</a>
							</dd>
						</dl>
					</div>
				</div> -->

      </div>
    </div>
    <!-- //상단 배너영역 -->


    <!-- header -->
    <header class="header">
      <div class="utility-menu">
        <div class="inner">
          <ul class="utility-menu__list">
            <li>
              <!-- resize -->
              <div class="krds-drop-wrap krds-resize" data-adjust="scale">
                <button type="button" class="krds-btn small text drop-btn">글자크기 설정 <i class="svg-icon ico-toggle"></i></button>
                <div class="drop-menu">
                  <div class="drop-in">
                    <ul class="drop-list">
                      <li><button type="button" class="item-link sm" data-adjust-scale="sm">작게</button></li>
                      <li><button type="button" class="item-link md active" data-adjust-scale="md">보통</button></li>
                      <li><button type="button" class="item-link lg" data-adjust-scale="lg">조금 크게</button></li>
                      <li><button type="button" class="item-link xlg" data-adjust-scale="xlg">크게</button></li>
                      <li><button type="button" class="item-link xxlg" data-adjust-scale="xxlg">가장크게</button></li>
                    </ul>
                    <div class="drop-bottom">
                      <button type="button" class="krds-btn medium text" data-adjust-scale="md"><i class="svg-icon ico-reset"></i> 초기화</button>
                    </div>
                  </div>
                </div>
              </div>
              <!-- //resize -->
            </li>
            <!-- 로그인 전 -->
            <li><button type="button">로그인</button></li>
            <li><button type="button">회원가입</button></li>

            <!-- 로그인 후 -->
            <!-- <li><button type="button">로그아웃</button></li>
            <li><button type="button">마이페이지</button></li> -->
          </ul>
          <a href="https://www.arko.or.kr/main/arko" target="_blank" rel="noopener noreferrer" title="새창 열림" class="arko-logo"><span class="sr-only">한국문화예술위원회</span></a>
        </div>
      </div>

      <div class="header-gnb">
        <div class="inner">
          <div class="h1-logo"><a href="/"><span class="sr-only">아르코예술기록원</span></a></div>

          <!-- 20261124 메뉴 변경 -->
          <!-- GNB -->
          <nav class="gnb">
            <ul class="gnb__depth">
              <li><a href="#n" class="depth1-link">아카이브</a>
                <div class="gnb__depth2">
                  <ul>
                    <li><a href="http://www.naver.com" class="depth2-link">소장기록물</a></li>
                    <li><a href="#n" class="depth2-link">소장컬렉션</a></li>
                    <li><a href="#n" class="depth2-link">인물·단체-DB</a></li>
                  </ul>
                </div>
              </li>
              <li><a href="#n" class="depth1-link">라이브러리</a>
                <div class="gnb__depth2">
                  <ul>
                    <li><a href="#n" class="depth2-link">일반자료</a></li>
                    <li><a href="#n" class="depth2-link">Web-DB</a></li>
                  </ul>
                </div>                
              </li>  
              <li><a href="#n" class="depth1-link">콘텐츠</a>
                <div class="gnb__depth2">
                  <ul>
                    <li><a href="#n" class="depth2-link">공연영상화</a></li>
                    <li><a href="#n" class="depth2-link">구술채록</a>
                      <ul class="gnb__depth3">
                        <li><a href="#n" class="depth3-link">생애사</a></li>
                        <li><a href="#n" class="depth3-link">주제사</a></li>
                      </ul>
                    </li>
                    <li><a href="#n" class="depth2-link">원테이블</a></li>                    
                    <li><a href="#n" class="depth2-link">예술가의 공간</a>
                      <ul class="gnb__depth3">
                        <li><a href="#n" class="depth3-link">나운영 서재</a></li>
                        <li><a href="#n" class="depth3-link">베니스비엔날레 한국관</a></li>
                      </ul>
                    </li>
                    <li><a href="#n" class="depth2-link">DA-Arts</a>
                      <ul class="gnb__depth3">
                        <li><a href="#n" class="depth3-link">민화 화본</a></li>
                        <li><a href="#n" class="depth3-link">르네쌍스(한국유성기음반)</a></li>
                        <li><a href="#n" class="depth3-link">공연 예술</a></li>
                        <li><a href="#n" class="depth3-link">한국현대음악</a></li>
                      </ul>
                    </li>
                  </ul>
                </div>                
              </li> 
              <li><a href="#n" class="depth1-link">이용안내</a>
                <div class="gnb__depth2">
                  <ul>
                    <li><a href="#n" class="depth2-link">FAQ</a></li>
                    <li><a href="#n" class="depth2-link">열람안내</a>
                      <ul class="gnb__depth3">
                        <li><a href="#n" class="depth3-link">운영시간</a></li>
                        <li><a href="#n" class="depth3-link">자료열람 안내</a></li>
                      </ul>
                    </li>
                    <!--
                    <li><a href="#n" class="depth2-link">서비스 소개</a>
                      <ul class="gnb__depth3">
                        <li><a href="#n" class="depth3-link">디지털 아카이브 소개</a></li>
                        <li><a href="#n" class="depth3-link">무대미술 사업안내</a></li>
                        <li><a href="#n" class="depth3-link">민화 화본</a></li>
                        <li><a href="#n" class="depth3-link">공연대본</a></li>
                        <li><a href="#n" class="depth3-link">르네쌍스</a></li>
                        <li><a href="#n" class="depth3-link">원테이블</a></li>
                      </ul>
                    </li>-->
                    <li><a href="#n" class="depth2-link">자료기증</a></li>
                    <li><a href="#n" class="depth2-link">공지사항</a></li>
                  </ul>
                </div>
              </li>   
              <li><a href="#n" class="depth1-link">기록원 소개</a>
                <div class="gnb__depth2">
                  <ul>
                    <li><a href="#n" class="depth2-link">소개</a>
                      <ul class="gnb__depth3">
                        <li><a href="#n" class="depth3-link">기록원소개</a></li>
                        <li><a href="#n" class="depth3-link">아카이브현황</a></li>
                        <li><a href="#n" class="depth3-link">사업안내</a></li>
                        <li><a href="#n" class="depth3-link">소개영상</a></li>
                      </ul>
                    </li>
                    <li><a href="#n" class="depth2-link">기록원 활동</a></li>
                    <li><a href="#n" class="depth2-link">조직도 및 연락처</a></li>
                    <li><a href="#n" class="depth2-link">찾아오시는 길</a></li>
                  </ul>
                </div>
              </li>  
            </ul>
          </nav>

          <!-- 통합검색 및 사이트맵 -->
          <div class="search-sitemap">
            <ul>
              <li><button type="button" class="btn-head-search"><span class="sr-only">통합검색</span></button></li>
              <li><button type="button" class="btn-head-sitemap"><span class="sr-only">사이트맵</span></button></li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 사이트맵 -->
      <div class="sitemap-wrap">
        <div class="sitemap-container">
          <div class="sitemap-head">
            <div class="sitemap-logo"><span class="sr-only">아르코예술기록원</span></div>
            <!-- 로그인 전 -->
            <!-- <ul class="sitemap-mobile-menu">
              <li><button type="button">로그인</button></li>
              <li><button type="button">회원가입</button></li>
            </ul> -->

            <!-- 20261207 SB v1.1 버튼추가 -->
            <!-- 로그인 후 -->
            <ul class="sitemap-mobile-menu">
              <li><button type="button">모바일 회원증</button></li>
              <li><button type="button">마이페이지</button></li>
              <li><button type="button">로그아웃</button></li>
            </ul>
          </div>         

          <!-- 20261124 메뉴 변경 -->
          <nav class="sitemap">
            <ul class="sitemap__depth">
              <li><a href="#n" class="depth1-link">아카이브</a>
                <ul class="sitemap__depth2">
                  <li><a href="UI_IAP_1111_L01.html" class="depth2-link">소장기록물</a></li>
                  <li><a href="#n" class="depth2-link">소장기록물</a></li>
                  <li><a href="#n" class="depth2-link">인물·단체-DB</a></li>
                </ul>
              </li>
              <li><a href="#n" class="depth1-link">라이브러리</a>
                <ul class="sitemap__depth2">
                  <li><a href="#n" class="depth2-link">일반자료</a></li>
                  <li><a href="#n" class="depth2-link">Web-DB</a></li>
                </ul>
              </li>  
              <li><a href="#n" class="depth1-link">콘텐츠</a>
                <ul class="sitemap__depth2">
                  <li><a href="#n" class="depth2-link">공연영상화</a></li>
                  <li><a href="UI_IAP_3111_L01.html" class="depth2-link">구술채록</a>
                    <ul class="sitemap__depth3">
                      <li><a href="UI_IAP_3111_L01.html" class="depth3-link">생애사</a></li>
                      <li><a href="#n" class="depth3-link">주제사</a></li>
                    </ul>
                  </li>
                  <li><a href="#n" class="depth2-link">원테이블</a></li>                  
                  <li><a href="#n" class="depth2-link">예술가의 공간</a>
                    <ul class="sitemap__depth3">
                      <li><a href="#n" class="depth3-link">나운영 서재</a></li>
                      <li><a href="#n" class="depth3-link">베니스비엔날레 한국관</a></li>
                    </ul>
                  </li>
                  
                  <li><a href="#n" class="depth2-link">DA-Arts</a>
                    <ul class="sitemap__depth3">
                      <li><a href="#n" class="depth3-link">민화 화본</a></li>
                      <li><a href="#n" class="depth3-link">르네쌍스(한국유성기음반)</a></li>
                      <li><a href="#n" class="depth3-link">공연 예술</a></li>
                      <li><a href="#n" class="depth3-link">한국현대음악</a></li>
                    </ul>
                  </li>
                </ul>
              </li> 
              <li><a href="#n" class="depth1-link">이용안내</a>
                <ul class="sitemap__depth2">
                  <li><a href="#n" class="depth2-link">FAQ</a></li>
                  <li><a href="#n" class="depth2-link">열람안내</a>
                    <ul class="sitemap__depth3">
                      <li><a href="#n" class="depth3-link">운영시간</a></li>
                      <li><a href="#n" class="depth3-link">자료열람 안내</a></li>
                    </ul>
                  </li>
                  <!--
                  <li><a href="#n" class="depth2-link">서비스 소개</a>
                    <ul class="sitemap__depth3">
                      <li><a href="#n" class="depth3-link">디지털 아카이브 소개</a></li>
                      <li><a href="#n" class="depth3-link">무대미술 사업안내</a></li>
                      <li><a href="#n" class="depth3-link">민화 화본</a></li>
                      <li><a href="#n" class="depth3-link">공연대본</a></li>
                      <li><a href="#n" class="depth3-link">르네쌍스</a></li>
                      <li><a href="#n" class="depth3-link">원테이블</a></li>
                    </ul>
                  </li> -->
                  <li><a href="#n" class="depth2-link">자료기증</a></li>
                  <li><a href="#n" class="depth2-link">공지사항</a></li>
                </ul>
              </li>   
              <li><a href="#n" class="depth1-link">기록원 소개</a>
                <ul class="sitemap__depth2">
                  <li><a href="#n" class="depth2-link">소개</a>
                    <ul class="sitemap__depth3">
                      <li><a href="#n" class="depth3-link">기록원소개</a></li>
                      <li><a href="#n" class="depth3-link">아카이브현황</a></li>
                      <li><a href="#n" class="depth3-link">사업안내</a></li>
                      <li><a href="#n" class="depth3-link">소개영상</a></li>
                    </ul>
                  </li>
                  <li><a href="#n" class="depth2-link">기록원 활동</a></li>
                  <li><a href="#n" class="depth2-link">조직도 및 연락처</a></li>
                  <li><a href="#n" class="depth2-link">찾아오시는 길</a></li>
                </ul>
              </li> 
              <li><a href="#n" class="depth1-link">마이페이지</a>
                <ul class="sitemap__depth2">
                  <li><a href="#n" class="depth2-link">내정보</a>
                    <ul class="sitemap__depth3">
                      <li><a href="#n" class="depth3-link">회원정보 수정</a></li>
                      <li><a href="#n" class="depth3-link">비밀번호 변경</a></li>
                      <li><a href="#n" class="depth3-link">개인화 서비스 동의 관리</a></li>
                      <li><a href="#n" class="depth3-link">회원탈퇴</a></li>
                    </ul>
                  </li>
                  <li><a href="#n" class="depth2-link">예약 및 열람현황</a>
                    <ul class="sitemap__depth3">
                      <li><a href="#n" class="depth3-link">열람 신청 내역</a></li>
                      <li><a href="#n" class="depth3-link">담은 기록물</a></li>
                      <li><a href="#n" class="depth3-link">열람 이력</a></li>
                    </ul>
                  </li>
                  <li><a href="#n" class="depth2-link">최근 검색</a>
                    <ul class="sitemap__depth3">
                      <li><a href="#n" class="depth3-link">최근 검색어</a></li>
                      <li><a href="#n" class="depth3-link">최근 검색 자료</a></li>
                    </ul>
                  </li>
                  <li><a href="#n" class="depth2-link">서재 즐겨찾기</a></li>
                  <li><a href="#n" class="depth2-link">맞춤 설정</a>
                    <ul class="sitemap__depth3">
                      <li><a href="#n" class="depth3-link">알림 설정</a></li>
                      <li><a href="#n" class="depth3-link">맞춤 추천 설정</a></li>
                      <li><a href="#n" class="depth3-link">추천 콘텐츠</a></li>
                    </ul>
                  </li>
                  <li><a href="#n" class="depth2-link">나의 알림</a></li>
                  <li><a href="#n" class="depth2-link">1:1 문의</a></li>
                </ul>
              </li>  
            </ul>

            <div class="sitemp-moblie-foot">
              <a href="tel:02-760-4750" class="btn-moblie-tel">대표전화 02-760-4750</a>
            </div>
          </nav>          

          <button type="button" class="btn-sitemap-off"><span class="sr-only">닫기</span></button>
        </div> <!-- //sitemap-container -->
      </div>      

      <div class="header-notice">
        <div class="inner">
          <dl class="header-notice__cont">
            <dt>NOTICE</dt>
            <dd>
              <a href="#n">한국예술디지털아카이브(DA-Arts) 디지털 기록물 열람 서비스 변경 안내</a>
              <span class="notice-date">2026.03.27</span>
            </dd>
          </dl>
          <!-- 20261209 [감리웹접근성] 링크 텍스트 추가 -->
          <button type="button" class="header-notice__btn"><span class="sr-only">공지 닫기</span></button>
        </div>
      </div>

      <!-- 통합검색 -->
      <div class="header-integrated">
        <div class="inner">
          <!-- 20261209 [감리웹접근성] 링크 텍스트 추가 -->
          <div class="sch-input">
            <input type="text" class="krds-input medium" id="headSearchWrdTotal" placeholder="키워드를 입력하세요." title="통합검색 검색어">
            <button type="button" class="krds-btn icon xlarge ico-search" id="btn-search-total">
              <span class="sr-only">검색</span>
              <i class="svg-icon ico-sch"></i>
            </button>
          </div>
          <button type="button" class="btn-head-search-close"><span class="sr-only">통합검색 닫기</span></button>
        </div>        
      </div>
    </header><!-- // header -->`;

    elFooter.outerHTML = `
      <!-- 푸터 영역 -->
    <footer class="arko-footer">
      <div class="arko-foot-head">
        <div class="inner">
          <ul class="arko-foot-utility">
            <li><a href="#n">찾아오시는길</a></li>
            <li><a href="#n">개인정보처리방침</a></li>
            <li><a href="#n">이메일주소무단수집거부</a></li>
          </ul>

          <div class="arko-foot-conts">
            <div class="arko-foot-logo"></div>
            <dl class="arko-foot-sns">
              <dt>아르코예술기록원 SNS</dt>
              <dd>
                <a href="#n" class="btn-sns-facebook"><span class="sr-only">페이스북</span></a>
                <a href="#n" class="btn-sns-instagram"><span class="sr-only">인스타그램</span></a>
              </dd>
            </dl>
          </div>          
        </div>
      </div>
      <div class="arko-foot-body">
        <div class="inner">
          <div class="arko-foot-info">
            <div class="arko-address">
              <p>본원(서초동) 서울 서초구 남부순환로 2406 예술의전당 한가람디자인미술관 2층 분원</p>
              <p>(대학로) 서울 종로구 대학로10길 17 대학로예술극장 1층</p>
            </div>
            <!-- 20261207 감리 p183 수정 -->
            <ul class="arko-tel">
              <li>Email : <a href="mailto:artsarchive@arko.or.kr">artsarchive@arko.or.kr</a></li>
              <li>Tel : <a href="tel:02-760-4750">02-760-4750</a></li>
            </ul>
            <p class="arko-copy">
              COPYRIGHTⒸ2020 by 아르코예술기록원. ALL RIGHTS RESERVED.
            </p>
          </div>

          <div class="arko-foot-site">
            <!-- 20261111 v0.86 추천사이트 삭제 -->
            <!-- <div class="foot-select">
              <select title="추천 사이트">
                <option value="">추천 사이트</option>
                <option value="http://www.gokams.or.kr">예술경영지원센터</option>
                <option value="http://www.kawf.kr">한국예술인복지재단</option>
                <option value="https://www.arte.or.kr">한국문화예술교육진흥원</option>
                <option value="https://www.kocaca.or.kr">한국문화예술회관연합회</option>
              </select>
            </div> -->
            
            <!-- 20261111 v0.86 리스트 수정 -->
            <!-- 20261209 [감리웹접근성] title 수정 -->
            <div class="foot-select">
              <select title="패밀리 사이트-새 창 제공" id="familySite">
                <option value="">패밀리 사이트</option>
                <option value="https://www.arko.or.kr/main/arko">한국문화예술위원회</option>
                <option value="https://www.arko.or.kr/arthouse/">예술가의집</option>
                <option value="https://theater.arko.or.kr/home/ko/main">아르코·대학로예술극장</option>
                <option value="https://www.arko.or.kr/artcenter/">아르코미술관</option>
                <option value="https://www.arko.or.kr/develop/">아르코예술인력개발원</option>
                <option value="https://www.arko.or.kr/biennale/">베니스비엔날레 한국관</option>
                <option value="https://www.arko.or.kr/pspace/">공연예술연습공간</option>
                <option value="https://www.ncas.or.kr/">국가문화예술지원시스템</option>
                <option value="https://artnuri.or.kr/">아트누리</option>
                <option value="https://thearts.arko.or.kr/thearts/">아르코 통합플랫폼</option>
                <option value="https://hrd.arko.or.kr/">문화예술 내일</option>
                <option value="https://thearts.arko.or.kr/asquare/">A SQUARE</option>
                <option value="https://www.publicart.or.kr/main.do">공공미술포털</option>
                <option value="https://munjang.or.kr/">문학광장</option>
                <option value="https://www.mnuri.kr/main/main.do">문화누리</option>
                <option value="https://thearts.arko.or.kr/thearts/youthculturepass">청년문화예술패스</option>
                <option value="https://arko.or.kr/supp/">예술나무</option>
                <option value="https://www.iha.go.kr/k-paan/">공연문화예술 아카이브 네트워크</option>
                <option value="https://kdp.aks.ac.kr/">한국학자료통합플랫폼</option>
              </select>
            </div>            
          </div>
        </div>
      </div>
    </footer>
    <!-- //푸터 영역 -->`;
});

