import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  User, 
  Lock, 
  ChevronRight, 
  MapPin, 
  Users, 
  Smartphone, 
  MessageSquare, 
  Phone, 
  Watch,
  ShieldCheck,
  AlertTriangle,
  Activity,
  Satellite,
  Router,
  Plus,
  Droplet,
  Settings,
  Home,
  Map,
  MessageCircle,
  BookOpen,
  ThumbsUp,
  ThumbsDown,
  BrainCircuit,
  Zap,
  Car,
  Languages,
  Dog,
  Plug,
  Accessibility
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import heroImage from '@/assets/crisis-cop-hero.jpg';

// Global state management
let appState = {
  currentPage: 'login',
  currentView: 'dashboard',
  isAuthenticated: false,
  hasProfile: false,
  onboardingStep: 1,
  alertActive: false,
  alertType: '',
  userProfile: {
    name: 'Sarah Johnson',
    address: '1600 Amphitheatre Parkway, Mountain View, CA',
    adults: 2,
    children: 1,
    seniors: 0,
    hasWheelchairNeeds: false,
    needsElectricity: false,
    hasPets: true,
    primaryLanguage: 'English',
    hasVehicle: true,
    alertMethod: 'app'
  },
  communityReports: [
    { id: 1, type: 'flooding', text: 'Minor flooding reported at Oak & Elm intersection', time: '15 mins ago', confirmations: 2 },
    { id: 2, type: 'tree', text: 'Fallen tree blocking Pine Street', time: '32 mins ago', confirmations: 5 },
    { id: 3, type: 'power', text: 'Power outage affecting Maple Avenue area', time: '1 hour ago', confirmations: 8 }
  ]
};

const CrisisCop = () => {
  const [state, setState] = useState(appState);
  const [isLoading, setIsLoading] = useState(false);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [onboardingData, setOnboardingData] = useState({});

  const updateState = (updates: any) => {
    appState = { ...appState, ...updates };
    setState(appState);
  };

  // Login simulation
  const handleLogin = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    updateState({ 
      isAuthenticated: true, 
      currentPage: state.hasProfile ? 'main' : 'onboarding' 
    });
    setIsLoading(false);
  };

  // Onboarding navigation
  const nextOnboardingStep = () => {
    if (state.onboardingStep < 4) {
      updateState({ onboardingStep: state.onboardingStep + 1 });
    } else {
      updateState({ 
        currentPage: 'main', 
        hasProfile: true,
        userProfile: { ...state.userProfile, ...onboardingData }
      });
    }
  };

  // Alert simulation
  const runAlertSimulation = async (type: string) => {
    setSimulationRunning(true);
    
    // Phase 1: AI Analysis
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    // Phase 2: Activate Alert
    updateState({ 
      alertActive: true, 
      alertType: type 
    });
    
    setSimulationRunning(false);
  };

  // View navigation
  const switchView = (view: string) => {
    updateState({ currentView: view });
  };

  // Feedback submission
  const submitFeedback = (helpful: boolean) => {
    // Reset alert after feedback
    setTimeout(() => {
      updateState({ alertActive: false, alertType: '' });
    }, 2000);
  };

  // Login Page Component
  const LoginPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="surface-elevated border-0">
          <CardHeader className="space-y-6 text-center">
            <div className="mx-auto w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Crisis Cop</h1>
              <p className="text-muted-foreground">AI-Driven Disaster Copilot</p>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div 
              className="w-full h-48 rounded-lg bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImage})` }}
            />
            
            <div className="space-y-4">
              <div>
                <Input 
                  type="email" 
                  placeholder="Email Address" 
                  defaultValue="demo@crisis.cop"
                  className="rounded-lg"
                />
              </div>
              <div>
                <Input 
                  type="password" 
                  placeholder="Password" 
                  defaultValue="password"
                  className="rounded-lg"
                />
              </div>
              
              <Button 
                onClick={handleLogin} 
                disabled={isLoading}
                className="w-full rounded-lg bg-primary hover:bg-primary-hover"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    <span>Authenticating...</span>
                  </div>
                ) : (
                  'Login'
                )}
              </Button>
              
              <Button variant="outline" className="w-full rounded-lg">
                Sign Up
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Onboarding Component
  const OnboardingPage = () => {
    const steps = [
      { title: 'Location Setup', icon: MapPin },
      { title: 'Household Details', icon: Users },
      { title: 'Specific Needs', icon: Shield },
      { title: 'Communication', icon: Smartphone }
    ];

    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          <Card className="surface-elevated border-0">
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Setup Your Profile</h2>
                <Badge variant="outline">Step {state.onboardingStep} of 4</Badge>
              </div>
              
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${(state.onboardingStep / 4) * 100}%` }}
                />
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {state.onboardingStep === 1 && (
                <div className="space-y-4">
                  <h3 className="font-medium flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>Where should we protect you?</span>
                  </h3>
                  <Input 
                    placeholder="Home Address" 
                    defaultValue="1600 Amphitheatre Parkway, Mountain View, CA"
                    className="rounded-lg"
                  />
                  <Button variant="outline" className="w-full rounded-lg">
                    <MapPin className="w-4 h-4 mr-2" />
                    Use My Current Location
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    Your precise location enables hyperlocal risk forecasting.
                  </p>
                </div>
              )}
              
              {state.onboardingStep === 2 && (
                <div className="space-y-4">
                  <h3 className="font-medium flex items-center space-x-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span>Tell us about your household</span>
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Adults</label>
                      <Input type="number" defaultValue="2" className="rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Children</label>
                      <Input type="number" defaultValue="1" className="rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Seniors</label>
                      <Input type="number" defaultValue="0" className="rounded-lg" />
                    </div>
                  </div>
                </div>
              )}
              
              {state.onboardingStep === 3 && (
                <div className="space-y-4">
                  <h3 className="font-medium flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-primary" />
                    <span>Select any specific needs for tailored plans</span>
                  </h3>
                  <div className="space-y-3">
                    {[
                      { icon: Accessibility, label: 'Members with mobility issues', key: 'wheelchair' },
                      { icon: Plug, label: 'Requires electricity for medical devices', key: 'electricity' },
                      { icon: Dog, label: 'Have pets to evacuate', key: 'pets' },
                      { icon: Languages, label: 'Primary language is not English', key: 'language' },
                      { icon: Car, label: 'No personal vehicle for evacuation', key: 'vehicle' }
                    ].map(({ icon: Icon, label, key }) => (
                      <div key={key} className="flex items-center space-x-3">
                        <Checkbox id={key} defaultChecked={key === 'pets'} />
                        <Icon className="w-4 h-4 text-muted-foreground" />
                        <label htmlFor={key} className="text-sm flex-1">{label}</label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {state.onboardingStep === 4 && (
                <div className="space-y-4">
                  <h3 className="font-medium flex items-center space-x-2">
                    <Smartphone className="w-5 h-5 text-primary" />
                    <span>How should we reach you in a crisis?</span>
                  </h3>
                  <div className="space-y-3">
                    {[
                      { icon: Smartphone, label: 'In-App Notification', value: 'app', default: true },
                      { icon: MessageSquare, label: 'SMS Message', value: 'sms' },
                      { icon: Phone, label: 'Automated Voice Call', value: 'call' },
                      { icon: Watch, label: 'Wearable Device Alert', value: 'wearable', beta: true }
                    ].map(({ icon: Icon, label, value, default: isDefault, beta }) => (
                      <div key={value} className="flex items-center space-x-3">
                        <input 
                          type="radio" 
                          name="alert-method" 
                          id={value}
                          defaultChecked={isDefault}
                        />
                        <Icon className="w-4 h-4 text-muted-foreground" />
                        <label htmlFor={value} className="text-sm flex-1 flex items-center">
                          {label}
                          {beta && <Badge variant="secondary" className="ml-2 text-xs">Beta</Badge>}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <Button 
                onClick={nextOnboardingStep} 
                className="w-full rounded-lg bg-primary hover:bg-primary-hover"
              >
                {state.onboardingStep === 4 ? 'Finish Setup' : 'Continue'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  // Main App Component
  const MainApp = () => (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <h1 className="font-semibold">Crisis Cop</h1>
          </div>
          <Button variant="outline" size="sm">
            <User className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1">
        {state.currentView === 'dashboard' && <DashboardView />}
        {state.currentView === 'map' && <MapView />}
        {state.currentView === 'community' && <CommunityView />}
        {state.currentView === 'resources' && <ResourcesView />}
        {state.currentView === 'settings' && <SettingsView />}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-card border-t border-border px-4 py-2">
        <div className="flex justify-around">
          {[
            { id: 'dashboard', icon: Home, label: 'Dashboard' },
            { id: 'map', icon: Map, label: 'Live Map' },
            { id: 'community', icon: MessageCircle, label: 'Community' },
            { id: 'resources', icon: BookOpen, label: 'Resources' },
            { id: 'settings', icon: Settings, label: 'Settings' }
          ].map(({ id, icon: Icon, label }) => (
            <Button
              key={id}
              variant={state.currentView === id ? "default" : "ghost"}
              size="sm"
              onClick={() => switchView(id)}
              className="flex flex-col items-center space-y-1 h-auto py-2 rounded-lg"
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs">{label}</span>
            </Button>
          ))}
        </div>
      </nav>

      {/* Simulation Overlay */}
      {simulationRunning && <SimulationOverlay />}
      
      {/* Alert Notification */}
      {state.alertActive && <AlertNotification />}
    </div>
  );

  // Dashboard View
  const DashboardView = () => (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-1">Welcome, {state.userProfile.name}</h2>
        <p className="text-muted-foreground text-sm">Stay prepared and informed</p>
      </div>

      {/* Status Card */}
      <Card className={`${
        state.alertActive 
          ? state.alertType === 'flood' ? 'status-danger-subtle border-status-danger' : 'status-warning-subtle' 
          : 'status-safe-subtle'
      } ${state.alertActive ? 'alert-pulse' : ''}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center space-x-3">
            {state.alertActive ? (
              <AlertTriangle className={`w-6 h-6 ${
                state.alertType === 'flood' ? 'text-status-danger' : 'text-status-warning'
              }`} />
            ) : (
              <ShieldCheck className="w-6 h-6 text-status-safe" />
            )}
            <div>
              <h3 className="font-semibold">
                {state.alertActive 
                  ? state.alertType === 'flood' 
                    ? 'FLASH FLOOD WARNING - IMMINENT DANGER'
                    : 'WEATHER ALERT - TAKE PRECAUTIONS'
                  : 'ALL CLEAR'
                }
              </h3>
              <p className="text-sm opacity-90">
                {state.alertActive
                  ? 'Flooding is expected in your immediate area within the next 30 minutes. Evacuate if advised.'
                  : 'No immediate threats detected in your area. Risk Level: LOW'
                }
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Personalized Action Plan (appears during alert) */}
      {state.alertActive && (
        <Card className="status-danger-subtle border-status-danger">
          <CardHeader>
            <h3 className="font-semibold text-status-danger">YOUR PERSONALIZED ACTION PLAN - ACT NOW</h3>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-3">
              <Checkbox id="action-1" />
              <label htmlFor="action-1" className="text-sm">Move to higher ground immediately.</label>
            </div>
            <div className="flex items-center space-x-3">
              <Checkbox id="action-2" />
              <label htmlFor="action-2" className="text-sm">Your designated safe shelter is at 555 Highland Ave, Mountain View.</label>
            </div>
            {state.userProfile.hasPets && (
              <div className="flex items-center space-x-3">
                <Checkbox id="action-pets" />
                <label htmlFor="action-pets" className="text-sm font-medium text-status-danger">
                  REMINDER: Secure your pets in their carriers and take your pet evacuation kit.
                </label>
              </div>
            )}
            {!state.userProfile.hasVehicle && (
              <div className="flex items-center space-x-3">
                <Checkbox id="action-transport" />
                <label htmlFor="action-transport" className="text-sm">
                  ACTION: Your nearest public evacuation transport point is at Central Park Station.
                </label>
              </div>
            )}
            
            <div className="flex space-x-3 mt-6">
              <Button 
                onClick={() => submitFeedback(true)} 
                size="sm" 
                variant="status-safe"
                className="rounded-lg"
              >
                <ThumbsUp className="w-4 h-4 mr-2" />
                This was helpful
              </Button>
              <Button 
                onClick={() => submitFeedback(false)} 
                variant="outline" 
                size="sm"
                className="rounded-lg"
              >
                <ThumbsDown className="w-4 h-4 mr-2" />
                This was not helpful
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Profile Summary */}
      <Card className="surface-elevated">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Profile Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            <strong>Household:</strong> {state.userProfile.adults} Adults, {state.userProfile.children} Child
            {state.userProfile.hasPets ? ', Pets' : ''}
          </p>
          <p className="text-sm text-muted-foreground">
            <strong>Primary Alert:</strong> In-App
          </p>
          <Button variant="link" size="sm" className="p-0 h-auto text-primary">
            Edit Profile
          </Button>
        </CardContent>
      </Card>

      {/* Disaster Simulation Controls */}
      {!state.alertActive && (
        <Card className="surface-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center space-x-2">
              <Activity className="w-5 h-5 text-primary" />
              <span>Run Simulation</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 gap-3">
              <Button 
                onClick={() => runAlertSimulation('flood')} 
                variant="outline" 
                className="rounded-lg justify-start"
              >
                <Droplet className="w-4 h-4 mr-2" />
                Simulate Flash Flood
              </Button>
              <Button 
                onClick={() => runAlertSimulation('wildfire')} 
                variant="outline" 
                className="rounded-lg justify-start"
              >
                <Zap className="w-4 h-4 mr-2" />
                Simulate Wildfire
              </Button>
              <Button 
                onClick={() => runAlertSimulation('heatwave')} 
                variant="outline" 
                className="rounded-lg justify-start"
              >
                <Activity className="w-4 h-4 mr-2" />
                Simulate Heatwave
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  // Map View Component
  const MapView = () => (
    <div className="p-4">
      <div className="bg-muted rounded-lg h-96 relative overflow-hidden">
        <div className="absolute inset-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary rounded-full animate-pulse mx-auto flex items-center justify-center">
              <MapPin className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-medium">Your Location</h3>
              <p className="text-sm text-muted-foreground">Mountain View, CA</p>
            </div>
          </div>
        </div>
        
        {/* Data Source Overlays */}
        <div className="absolute top-4 left-4 space-y-2">
          <Button size="sm" variant="secondary" className="rounded-lg">
            <Satellite className="w-4 h-4 mr-2" />
            Satellite Data
          </Button>
          <Button size="sm" variant="secondary" className="rounded-lg">
            <Router className="w-4 h-4 mr-2" />
            IoT Sensors
          </Button>
          <Button size="sm" variant="secondary" className="rounded-lg">
            <Users className="w-4 h-4 mr-2" />
            Community Reports
          </Button>
        </div>
      </div>
    </div>
  );

  // Community View Component
  const CommunityView = () => (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Community Hub</h2>
        <Button size="sm" className="rounded-lg">
          <Plus className="w-4 h-4 mr-2" />
          Submit Report
        </Button>
      </div>
      
      <div className="space-y-3">
        {state.communityReports.map((report) => (
          <Card key={report.id} className="surface-elevated">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <Droplet className="w-5 h-5 text-blue-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm">{report.text}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-xs text-muted-foreground">{report.time}</span>
                    <Badge variant="secondary" className="text-xs">
                      {report.confirmations} confirmations
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  // Resources View Component  
  const ResourcesView = () => (
    <div className="p-4 space-y-4">
      <h2 className="font-semibold">Emergency Resources</h2>
      
      <div className="space-y-3">
        {[
          'How to Prepare a "Go-Bag"',
          'Creating a Family Evacuation Plan', 
          'Flood Safety Checklist',
          'Post-Disaster Mental Health Support'
        ].map((title, index) => (
          <Card key={index} className="surface-elevated interactive-hover">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-sm">{title}</h3>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  // Settings View Component
  const SettingsView = () => (
    <div className="p-4 space-y-4">
      <h2 className="font-semibold">Settings</h2>
      
      <div className="space-y-3">
        <Card className="surface-elevated">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Edit Profile</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="surface-elevated">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Language</span>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">English</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="surface-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Beta Features</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Mesh Network Mode (Offline)</span>
              <Badge variant="secondary" className="text-xs">Coming Soon</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Wearable Device Integration</span>
              <Badge variant="secondary" className="text-xs">Coming Soon</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Simulation Overlay Component
  const SimulationOverlay = () => (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4 surface-elevated">
        <CardContent className="p-6 space-y-4 text-center">
          <BrainCircuit className="w-12 h-12 text-primary mx-auto animate-pulse" />
          <h3 className="font-semibold">AI DETECTING THREAT...</h3>
          <p className="text-sm text-muted-foreground">ANALYZING HYPERLOCAL DATA</p>
          
          <div className="space-y-3">
            {[
              'Synthesizing Satellite Imagery...',
              'Correlating IoT Sensor Network Data...',
              'Verifying Community Reports...',
              'Generating Personalized Action Plan...'
            ].map((step, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Satellite className="w-4 h-4 text-primary" />
                <span className="text-sm flex-1 text-left">{step}</span>
                <Badge className="status-safe text-xs">DONE</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Alert Notification Component
  const AlertNotification = () => (
    <div className="fixed top-4 left-4 right-4 z-40">
      <Card className="status-danger-subtle border-status-danger slide-enter">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-5 h-5 text-status-danger" />
            <div>
              <p className="font-medium text-status-danger">Crisis Alert</p>
              <p className="text-sm">Flash flood warning in your area. Check your action plan.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Main render logic
  if (!state.isAuthenticated) {
    return <LoginPage />;
  }
  
  if (state.currentPage === 'onboarding') {
    return <OnboardingPage />;
  }
  
  return <MainApp />;
};

