'use client'

import { useEffect } from 'react'

export default function AdSenseBanner() {
	useEffect(() => {
		// AdSense 스크립트가 이미 로드되었는지 확인
		if (typeof window !== 'undefined' && !window.adsbygoogle) {
			const script = document.createElement('script')
			script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5469112793661881'
			script.crossOrigin = 'anonymous'
			script.async = true
			document.head.appendChild(script)
		}

		// AdSense 광고 초기화
		if (typeof window !== 'undefined' && window.adsbygoogle) {
			try {
				(window.adsbygoogle = window.adsbygoogle || []).push({})
			} catch (error) {
				console.error('AdSense 초기화 오류:', error)
			}
		}
	}, [])

	return (
		<div className="mb-8 text-center">
			{/* 모든_아티클_상단 */}
			<ins 
				className="adsbygoogle"
				style={{ display: 'block' }}
				data-ad-client="ca-pub-5469112793661881"
				data-ad-slot="9184558518"
				data-ad-format="auto"
				data-full-width-responsive="true"
			/>
		</div>
	)
}
