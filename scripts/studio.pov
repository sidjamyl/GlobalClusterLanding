#version 3.7;
#include "shapes.inc"
global_settings {assumed_gamma 1.0 max_trace_level 6}
background {color rgbt <0,0,0,1>}
camera {orthographic location <6,4,-10> right 5*x up 5*y look_at 0}
#ifdef (Turn)
light_source {<-5,9,-3> rgb 1.32}
light_source {<3,4,5> rgb 1.65}
#else
light_source {<-5,9,-3> rgb 1.32 area_light 4*x,4*z,5,5 adaptive 1 jitter}
light_source {<3,4,5> rgb 1.65 area_light 3*x,4*y,4,4 adaptive 1}
#end
light_source {<3,1,-7> rgb <.4,.42,.48>}
sphere {0,50 hollow no_image no_shadow inverse pigment{gradient y color_map{[0 rgb .04][.27 rgb 1.7][.45 rgb .08][.49 rgb .04][.50 rgb 2][.57 rgb 3][.58 rgb .15][.76 rgb .2][.79 rgb 4][.93 rgb 2][1 rgb .04]} scale 100 translate -50*y rotate <12,0,28>} finish{emission 1 diffuse 0}}
#declare Silver=texture{pigment{rgb <.57,.60,.63>} finish{diffuse .48 specular .7 roughness .009 reflection .34 metallic}}
#declare Chrome=texture{pigment{rgb <.42,.45,.5>} finish{diffuse .31 specular 1 roughness .002 reflection .71 metallic}}
#declare White=texture{pigment{rgb .83} finish{diffuse .73 specular .34 roughness .04}}
#declare Grey=texture{pigment{rgb <.092,.106,.12>} finish{diffuse .7 specular .36 roughness .03 reflection .04}}
#declare Black=texture{pigment{rgb <.009,.011,.014>} finish{diffuse .63 specular .19 roughness .035}}
#declare Glass=texture{pigment{rgb <.012,.021,.027>} finish{diffuse .4 specular .8 reflection .13}}
#declare Orange=texture{pigment{rgb <1,.098,.007>} finish{diffuse .8 specular .21 roughness .025}}
#macro Block(P,D,R,T) object{Round_Box(P-D/2,P+D/2,R,no) texture{T}} #end
#macro Rod(P,Q,R,T) cylinder{P,Q,R texture{T}} #end
#macro Ring(R,I,W,T)
difference{object{Round_Cylinder(-W*z,W*z,R,.026,0)} cylinder{-2*z,2*z,I} texture{T}}
#end
#ifndef (Model) #declare Model=frame_number; #end
#switch(Model)
#case(1)
union{
 Rod(-1.32*z,1.34*z,1,Grey)
 #for(J,0,55)
 union{Block(<0,1,.04>,<.039,.245,2.24>,.016,Grey) rotate z*J*360/56}
 #end
 object{Round_Cylinder(1.25*z,1.89*z,1.14,.11,0) texture{Grey}}
 object{Round_Cylinder(-1.39*z,-1.16*z,1.14,.04,0) texture{Silver}}
 object{Round_Cylinder(-1.58*z,-1.37*z,.85,.07,0) texture{Grey}}
 Rod(-1.64*z,-1.55*z,.54,Silver)
 Rod(-1.67*z,-1.63*z,.4,Black)
 Rod(-2.44*z,-1.65*z,.26,Chrome)
 Rod(-2.45*z,-2.44*z,.083,Black)
 Block(<0,.25,-2.10>,<.094,.073,.52>,.02,Silver)
 #for(J,0,7)
 union{Rod(<0,.99,-1.47>,<0,.99,-1.39>,.08,Chrome) Rod(<0,.99,-1.48>,<0,.99,-1.47>,.04,Black) rotate z*J*45}
 #end
 #for(J,-1,1,2)
 Block(<.9*J,-1.14,0>,<.63,.18,2.32>,.04,Grey)
 Block(<.79*J,-.83,0>,<.2,.6,1.9>,.04,Grey)
 #end
 Block(<0,1.15,.22>,<1.1,.5,1.18>,.06,Orange)
 Block(<0,1.43,.22>,<1.16,.1,1.24>,.04,Orange)
 #for(J,0,1)
 Rod(<.5,1.23,J*.42>,<.79,1.23,J*.42>,.117,Black)
 #end
 rotate -17*y scale .93
 #ifdef (Turn) rotate y*360*clock #end
}
#break
#case(2)
union{
 Block(<0,-.8,0>,<3.96,.14,2.64>,.055,Silver)
 Block(<0,-.73,-.84>,<1.72,.012,.76>,.004,Grey)
 Block(<0,-.724,-.84>,<1.70,.012,.74>,.004,Silver)
 #for(J,0,5)
 #for(K,0,13)
 Block(<(K-6.5)*.24,-.71,-.25+J*.235>,<.219,.054,.21>,.022,Black)
 #end
 #end
 union{Block(<0,1.29,0>,<3.96,2.58,.098>,.047,Silver)
 Block(<0,1.29,-.048>,<3.93,2.55,.026>,.012,Black)
 box{<-1.89,.12,-.067>,<1.89,2.47,-.063> pigment{bozo color_map{[0 rgb .004][.38 rgb .018][.5 rgb <.4,.04,.01>][.56 rgb <1,.17,.02>][.59 rgb <.9,.05,.01>][.65 rgb .01][1 rgb .04]} scale <3,.6,1> rotate 25*z} finish{emission .5}}
 rotate x*13 translate <0,-.78,1.27>}
 scale .97 translate -.4*z
 #ifdef (Turn) scale .96 #end
 #ifdef (Turn) rotate y*360*clock #end
}
#break
#case(3)
union{
 #for(J,0,4)
 union{Rod(<0,-1.48,0>,<0,-1.65,1.09>,.066,Chrome) Rod(<-.08,-1.78,1.09>,<.08,-1.78,1.09>,.148,Black) rotate y*J*72}
 #end
 Rod(-1.53*y,-.59*y,.11,Chrome)
 Rod(-1.08*y,-.5*y,.19,Black)
 Block(<0,-.465,0>,<2.1,.33,1.97>,.156,Black)
 Block(<0,-.655,.89>,<1.8,.18,.32>,.08,Grey)
 union{Block(<0,.91,0>,<1.94,1.98,.24>,.11,Grey)
 #for(J,0,29)
 Block(<0,.08+.056*J,-.121>,<1.64,.027,.02>,.008,Black)
 #end
 Block(<0,2.15,0>,<1.37,.49,.32>,.152,Black)
 rotate x*10 translate <0,-.36,.77>}
 #for(J,-1,1,2)
 Rod(<J*1,-.56,.16>,<J*1,.21,.16>,.065,Chrome)
 Block(<J*1,.22,.11>,<.21,.13,1.01>,.06,Black)
 #end
 Rod(<.1,-.65,-.28>,<.99,-.65,-.28>,.036,Black)
 Block(<1.06,-.65,-.28>,<.29,.08,.23>,.03,Orange)
 #ifdef (Turn) rotate y*360*clock #end
}
#break
#case(4)
union{
 Block(<0,-.12,.1>,<2.08,1.09,4.23>,.2,White)
 Block(<0,.62,.65>,<2.08,1.1,3.14>,.19,White)
 union{Block(<0,0,0>,<1.88,.97,.16>,.075,Glass) rotate 30*x translate <0,.67,-1.1>}
 Block(<0,-.54,-2>,<2.01,.36,.15>,.07,Black)
 Block(<0,-.22,-2.01>,<1.13,.34,.06>,.025,Grey)
 #for(J,-1,1,2)
 Block(<.77*J,-.13,-2.006>,<.39,.18,.051>,.022,Silver)
 Block(<1.038*J,.69,-.48>,<.037,.68,.85>,.017,Glass)
 Block(<1.12*J,.59,-.84>,<.21,.25,.26>,.05,Black)
 Block(<1.04*J,-.2,.21>,<.017,.179,3.68>,.008,Orange)
 Block(<1.04*J,.32,-.11>,<.022,.052,.23>,.009,Black)
 #for(K,-1,1,2)
 union{Rod(<.84,-.61,0>,<1.06,-.61,0>,.445,Black) Rod(<1.06,-.61,0>,<1.07,-.61,0>,.28,Silver) Rod(<1.08,-.61,0>,<1.07,-.61,0>,.11,Grey) translate <0,0,K*1.31> scale <J,1,1>}
 #end
 #end
 rotate 23*y scale .9
 #ifdef (Turn) rotate y*360*clock #end
}
#break
#case(5)
union{
 Block(0,<2.88,3.17,2.1>,.015,Grey)
 #for(J,0,5)
 Block(<0,-1.6+J*.64,0>,<3.05,.12,2.32>,.012,White)
 #end
 #for(J,-3,3)
 Block(<J*.47,0,-1.1>,<.04,3.16,.1>,.009,Silver)
 #end
 #for(J,-2,2)
 Block(<1.46,0,J*.49>,<.09,3.16,.039>,.009,Silver)
 #end
 #ifdef (Turn)
 #for(J,-3,3)
 Block(<J*.47,0,1.1>,<.04,3.16,.1>,.009,Silver)
 #end
 #for(J,-2,2)
 Block(<-1.46,0,J*.49>,<.09,3.16,.039>,.009,Silver)
 #end
 #end
 Block(<.49,1.77,.44>,<1.45,.42,.88>,.016,White)
 Block(<0,-1.02,-1.32>,<1.5,.095,.8>,.012,Orange)
 #ifdef (Turn) rotate y*360*clock #end
}
#break
#case(6)
#case(7)
#case(8)
union{
 #if(frame_number=6)
 difference{Ring(1.92,1.548,.44,Silver) torus{1.405,.312 rotate 90*x}}
 #for(J,-1,1,2)
 torus{1.79,.009 rotate 90*x translate J*.44*z texture{Grey}}
 torus{1.56,.015 rotate 90*x translate J*.43*z texture{Chrome}}
 #end
 #end
 #if(frame_number=7)
 #for(J,0,11)
 sphere{<1.405,0,0>,.298 rotate J*30*z texture{Chrome}}
 sphere{<1.359,.363,-.11>,.083 rotate J*30*z texture{Orange}}
 #end
 #for(J,-1,1,2)
 torus{1.405,.055 rotate 90*x translate J*.107*z texture{Orange}}
 #end
 #end
 #if(frame_number=8)
 difference{Ring(1.259,.85,.44,Chrome) torus{1.405,.312 rotate 90*x}}
 torus{.878,.03 rotate 90*x translate -.429*z texture{Silver}}
 #end
 rotate 24*y
}
#break
#end
