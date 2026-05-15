export const trackPageVisit = (screenName: string) => {
    // Log to localStorage or send to backend
    //   fetch('/api/log-event', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ event: 'screen_visited', screen: screenName, timestamp: new Date() })
    //   });
    console.log(screenName)
};