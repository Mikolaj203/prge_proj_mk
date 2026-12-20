import React, {useRef, useEffect} from 'react';
import Map from 'ol/Map';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import View from 'ol/View';
import {TileWMS} from 'ol/source';
import {useGeographic} from 'ol/proj';
import 'ol/ol.css';

function MapComponent() {

    const mapRef = useRef(null);

    useGeographic();

    useEffect(()=>{
        const map = new Map({
            target: mapRef.current,
            layers: [new TileLayer({source: new OSM()}),
            new TileLayer({
                source:new TileWMS({
                    url: 'http://localhost:9004/geoserver/prge/wms?',
                    params: {
                        //http://localhost:9004/geoserver/prge/wms?service=WMS&version=1.1.0&request=GetMap&layers=prge%3Akoszalin&bbox=316000.25%2C706000.25%2C316999.75%2C706999.75&width=768&height=768&srs=EPSG%3A2180&styles=&format=application/openlayers
                        'LAYERS': 'prge:koszalin',
                        'TILED': true
                    },
                    serverType: 'geoserver',
                    transition: 0
                })
            }),
            new TileLayer({
                source:new TileWMS({
                    url: 'http://localhost:9004/geoserver/prge/wms?',
                    params: {
                        //http://localhost:9004/geoserver/prge/wms?service=WMS&version=1.1.0&request=GetMap&layers=prge%3Aopatow&bbox=7529390.279574999%2C5628999.039713467%2C7529574.647756297%2C5629230.178206831&width=612&height=768&srs=EPSG%3A2178&styles=&format=application/openlayers
                        'LAYERS': 'prge:opatow',
                        'TILED': true
                    },
                    serverType: 'geoserver',
                    transition: 0
                })
            })
            ],
            view: new View(
                {
                    center: [21,52.23], zoom: 6
                }
            )
        })

    },[])

    return (
        <div className='mapComponent' ref={mapRef} style={{height: '100vh'}}></div>
    );
}
export default MapComponent;