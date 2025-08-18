'use client'

import { useEffect, useRef } from 'react'

// AdSense 타입 정의
declare global {
	interface Window {
		adsbygoogle: any[]
		adsenseInitialized?: boolean
	}
}

export default function AdSenseArticleBottom() {
	const adRef = useRef<HTMLModElement>(null)

	useEffect(() => {
		// 이미 초기화되었는지 확인
		if (typeof window !== 'undefined' && window.adsenseInitialized) {
			return
		}

		// AdSense 스크립트가 이미 로드되었는지 확인
		if (typeof window !== 'undefined' && !window.adsbygoogle) {
			const script = document.createElement('script')
			script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5469112793661881'
			script.crossOrigin = 'anonymous'
			script.async = true
			script.onload = () => {
				// 스크립트 로드 완료 후 초기화
				if (typeof window !== 'undefined' && window.adsbygoogle && adRef.current) {
					try {
						// 이미 광고가 로드되었는지 확인
						if (!adRef.current.hasAttribute('data-ad-status')) {
							(window.adsbygoogle = window.adsbygoogle || []).push({})
							window.adsenseInitialized = true
						}
					} catch (error) {
						console.error('AdSense 초기화 오류:', error)
					}
				}
			}
			document.head.appendChild(script)
		} else if (typeof window !== 'undefined' && window.adsbygoogle && adRef.current) {
			// 이미 스크립트가 로드된 경우
			try {
				// 이미 광고가 로드되었는지 확인
				if (!adRef.current.hasAttribute('data-ad-status')) {
					(window.adsbygoogle = window.adsbygoogle || []).push({})
					window.adsenseInitialized = true
				}
			} catch (error) {
				console.error('AdSense 초기화 오류:', error)
			}
		}
	}, [])

	return (
		<div className="mt-12 text-center">
			{/* 아티클_상세_하단 */}
			<ins 
				ref={adRef}
				className="adsbygoogle"
				style={{ display: 'block' }}
				data-ad-client="ca-pub-5469112793661881"
				data-ad-slot="1700921792"
				data-ad-format="auto"
				data-full-width-responsive="true"
			/>
		</div>
	)
}
